const GOOGLE_PRODUCT_CATEGORIES: Record<string, string> = {
  'coloring-book': 'Media > Books',
  'snack-wrap': 'Food, Beverages & Tobacco > Food Items > Snack Foods',
  'popcorn-box': 'Arts & Entertainment > Party & Celebration > Party Supplies',
  'party-hat': 'Arts & Entertainment > Party & Celebration > Party Supplies > Party Hats',
  'gift-box': 'Arts & Entertainment > Party & Celebration > Gift Giving',
  'employee-gifts': 'Arts & Entertainment > Party & Celebration > Gift Giving',
  'bottle-label': 'Arts & Entertainment > Party & Celebration > Party Supplies',
  'backdrop-sign': 'Arts & Entertainment > Party & Celebration > Party Supplies',
}

export function googleProductCategory(category?: string): string {
  return (
    (category && GOOGLE_PRODUCT_CATEGORIES[category]) ||
    'Arts & Entertainment > Party & Celebration'
  )
}

export function merchantOfferPolicies() {
  return {
    hasMerchantReturnPolicy: {
      '@type': 'MerchantReturnPolicy',
      applicableCountry: 'IL',
      returnPolicyCategory: 'https://schema.org/MerchantReturnNotPermitted',
      description:
        'הזמנה אישית לא ניתנת לביטול לאחר ההזמנה. אם המוצר פגום או שיש טעות של העסק, יינתן תיקון, החלפה או החזר מלא לפי מחיר המוצר, בלי דמי ביטול.',
    },
    shippingDetails: {
      '@type': 'OfferShippingDetails',
      shippingDestination: {
        '@type': 'DefinedRegion',
        addressCountry: 'IL',
      },
      shippingRate: {
        '@type': 'MonetaryAmount',
        value: 50,
        currency: 'ILS',
      },
      description:
        'משלוח לכל הארץ בעלות קבועה של 50 ש״ח. במשלוח גדול או חריג, עלות המשלוח תתומחר בנפרד ותאושר מראש בהצעת המחיר. יש להזמין לפחות שבועיים לפני האירוע.',
    },
  }
}
