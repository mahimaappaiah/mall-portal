/**
 * Ranking Algorithm Engine for Mall Discovery & Brand Recommendation
 */

const FLOOR_MAP = {
  'ground': 0,
  '1st': 1,
  '2nd': 2,
  '3rd': 3
};

const TIER_WEIGHT_MAP = {
  1: 1.0,  // Platinum
  2: 0.75, // Gold
  3: 0.50, // Silver
  4: 0.25  // Basic
};

/**
 * Calculates the Trending Score for a given brand based on activity over the last hour.
 * Formula: Trending = (checkins_last_1h * 0.50) + (orders_last_1h * 0.30) + (reservations_last_1h * 0.20)
 */
async function calculateTrendingScore(brandId, prisma) {
  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

  const [checkinsCount, ordersCount, reservationsCount] = await Promise.all([
    prisma.activityLog.count({
      where: {
        brand_id: brandId,
        event_type: 'checkin',
        created_at: { gte: oneHourAgo }
      }
    }),
    prisma.order.count({
      where: {
        brand_id: brandId,
        created_at: { gte: oneHourAgo }
      }
    }),
    prisma.reservation.count({
      where: {
        brand_id: brandId,
        created_at: { gte: oneHourAgo }
      }
    })
  ]);

  const trendingScore = (checkinsCount * 0.50) + (ordersCount * 0.30) + (reservationsCount * 0.20);
  return Number(trendingScore.toFixed(2));
}

/**
 * Computes Package Weight based on Brand Tier Priority or stored package_weight.
 */
function getPackageWeight(brand) {
  if (brand.package_weight && brand.package_weight > 0) {
    return brand.package_weight;
  }
  return TIER_WEIGHT_MAP[brand.tier_priority] || 0.25;
}

/**
 * Calculates Relevance Match (1.0 = exact subcategory, 0.5 = category match, 0.0 = no match).
 */
function calculateRelevanceMatch(brand, reqCategory, reqSubcategory, userPref) {
  const targetCategory = reqCategory || (userPref ? userPref.category : null);
  const targetSubcategory = reqSubcategory || (userPref ? userPref.subcategory : null);

  if (!targetCategory) return 0.5; // default mid match if no preference/category specified

  const categoryMatches = brand.category.toLowerCase() === targetCategory.toLowerCase();
  if (!categoryMatches) return 0.0;

  if (targetSubcategory && Array.isArray(brand.subcategories)) {
    const subMatch = brand.subcategories.some(sub => 
      sub.toLowerCase() === targetSubcategory.toLowerCase()
    );
    if (subMatch) return 1.0;
  }

  return 0.5; // Category match only
}

/**
 * Calculates Proximity Boost based on floor distance.
 * 1.0 = same floor, 0.5 = 1 floor away, 0.2 = 2+ floors away, 0.0 = unknown
 */
function calculateProximityBoost(brandFloor, userFloor) {
  if (!userFloor || !brandFloor) return 0.0;

  const brandFloorNorm = brandFloor.toLowerCase().trim();
  const userFloorNorm = userFloor.toLowerCase().trim();

  const brandIndex = FLOOR_MAP[brandFloorNorm];
  const userIndex = FLOOR_MAP[userFloorNorm];

  if (brandIndex === undefined || userIndex === undefined) return 0.0;

  const distance = Math.abs(brandIndex - userIndex);
  if (distance === 0) return 1.0;
  if (distance === 1) return 0.5;
  return 0.2;
}

/**
 * Calculates Final Score for a brand.
 * Final = (Package_Weight * 0.40) + (Trending_Score * 0.35) + (Relevance_Match * 0.15) + (Proximity_Boost * 0.10)
 */
function calculateFinalScore(brand, trendingScore, reqCategory, reqSubcategory, userPref, reqFloor, userFloor) {
  const packageWeight = getPackageWeight(brand);
  const relevanceMatch = calculateRelevanceMatch(brand, reqCategory, reqSubcategory, userPref);
  const effectiveFloor = reqFloor || userFloor || (userPref ? userPref.floor_detected : null);
  const proximityBoost = calculateProximityBoost(brand.floor, effectiveFloor);

  const finalScore = (packageWeight * 0.40) + 
                     (trendingScore * 0.35) + 
                     (relevanceMatch * 0.15) + 
                     (proximityBoost * 0.10);

  return Number(finalScore.toFixed(3));
}

/**
 * Checks item availability / size stock for a brand.
 */
function checkInStock(brand, sizeFilter) {
  if (!brand.items_available) return true;
  if (!sizeFilter) return true;

  const items = typeof brand.items_available === 'string' 
    ? JSON.parse(brand.items_available) 
    : brand.items_available;

  // Search across garment types / items for size > 0
  for (const itemKey in items) {
    const itemData = items[itemKey];
    if (typeof itemData === 'object' && itemData !== null) {
      if (itemData[sizeFilter] && Number(itemData[sizeFilter]) > 0) {
        return true;
      }
    }
  }

  return false;
}

module.exports = {
  calculateTrendingScore,
  getPackageWeight,
  calculateRelevanceMatch,
  calculateProximityBoost,
  calculateFinalScore,
  checkInStock
};
