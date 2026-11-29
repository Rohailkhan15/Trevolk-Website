/*
 * The three service families on the Services page.
 *
 * A service's family comes from its `category` field in Sanity when that is
 * set. When it is not (an older service, or one added before the field
 * existed), it is worked out from the service name, so a new service always
 * lands in a band instead of vanishing. Anything the name does not match goes
 * to AI and Automation, the main family.
 *
 * `title` and `line` are page copy: edit them freely.
 */
export const families = [
  {
    id: "ai-automation",
    title: "AI and Automation",
    highlight: "Automation",
    short: "AI & Automation",
    tiny: "AI",
    line: "Software that takes the repeat work off your team, and AI shaped around how your business talks and works.",
  },
  {
    id: "web-product",
    title: "Web and Product",
    highlight: "Product",
    short: "Web & Product",
    tiny: "Web",
    line: "Something real on the internet: a site your customers use, or the first version of a product you want to test.",
  },
  {
    id: "business-systems",
    title: "Business Systems",
    highlight: "Systems",
    short: "Business Systems",
    tiny: "Business",
    line: "The everyday tools a local shop runs on, set up properly from day one.",
  },
];

const FALLBACK = "ai-automation";

/* Which blueprint diagram a service card gets, from its name. "flow" is the fallback. */
export function serviceKind(name = "") {
  if (/\bpos\b|point.of.sale|billing|inventory|checkout|till\b/i.test(name)) return "pos";
  if (/chat|support|bot|assistant/i.test(name)) return "chat";
  if (/fine.?tun|tuning/i.test(name)) return "tune";
  if (/train|machine.learning|\bml\b|model/i.test(name)) return "model";
  if (/mvp|prototype|saas|product|\bapp\b/i.test(name)) return "product";
  if (/web|site|store|shop|landing/i.test(name)) return "web";
  if (/data|report|analytic|dashboard/i.test(name)) return "data";
  return "flow";
}

const familyOfKind = {
  flow: "ai-automation",
  chat: "ai-automation",
  tune: "ai-automation",
  model: "ai-automation",
  data: "ai-automation",
  web: "web-product",
  product: "web-product",
  pos: "business-systems",
};

/* Order inside a family when Sanity gives no `order`: the broad service first. */
const kindRank = { flow: 0, chat: 1, tune: 2, model: 3, data: 4, web: 0, product: 1, pos: 0 };

export function familyOf(service) {
  if (families.some((f) => f.id === service.category)) return service.category;
  return familyOfKind[serviceKind(service.name)] || FALLBACK;
}

/* Families in page order, each with its services, leaving out empty ones. */
export function groupByFamily(services = []) {
  return families
    .map((family) => ({
      ...family,
      services: services
        .filter((s) => familyOf(s) === family.id)
        .sort((a, b) => {
          const ao = a.order ?? kindRank[serviceKind(a.name)] ?? 9;
          const bo = b.order ?? kindRank[serviceKind(b.name)] ?? 9;
          return ao - bo;
        }),
    }))
    .filter((family) => family.services.length > 0);
}
