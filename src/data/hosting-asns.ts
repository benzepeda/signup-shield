/**
 * Autonomous systems that mostly serve cloud, hosting, VPN or proxy traffic
 * rather than home or mobile users.
 *
 * Source: compiled for this project from public Regional Internet Registry
 * WHOIS records (ARIN, RIPE NCC, APNIC, LACNIC, AFRINIC) and public PeeringDB
 * entries. ASN-to-operator assignments are public facts; this compilation is
 * released under the MIT license with the rest of signup-shield.
 *
 * It is deliberately short and will never be complete: providers add
 * networks all the time. Pass your own with `options.extraHostingAsns`, or
 * resolve the IP's organisation yourself and pass it as `ipOrg`.
 */
export const HOSTING_ASNS: ReadonlyMap<number, string> = new Map<number, string>([
  [3223, "Voxility"],
  [8075, "Microsoft Azure"],
  [8100, "QuadraNet"],
  [8560, "IONOS"],
  [8987, "Amazon AWS"],
  [9009, "M247"],
  [12876, "Scaleway"],
  [13335, "Cloudflare"],
  [14061, "DigitalOcean"],
  [14618, "Amazon AWS"],
  [15169, "Google"],
  [16276, "OVHcloud"],
  [16509, "Amazon AWS"],
  [19527, "Google"],
  [20473, "Vultr (Choopa)"],
  [22612, "Namecheap"],
  [24940, "Hetzner"],
  [25820, "IT7 Networks"],
  [26496, "GoDaddy"],
  [28753, "Leaseweb"],
  [30633, "Leaseweb"],
  [31898, "Oracle Cloud"],
  [32613, "iWeb"],
  [35916, "Multacom"],
  [36352, "ColoCrossing"],
  [37963, "Alibaba Cloud"],
  [40676, "Psychz Networks"],
  [45090, "Tencent Cloud"],
  [45102, "Alibaba Cloud"],
  [46606, "Unified Layer"],
  [47583, "Hostinger"],
  [49981, "WorldStream"],
  [51167, "Contabo"],
  [51852, "Private Layer"],
  [53667, "FranTech (BuyVM)"],
  [54290, "Hostwinds"],
  [55286, "ServerMania"],
  [60781, "Leaseweb"],
  [62240, "Clouvider"],
  [63023, "GTHost"],
  [63949, "Akamai (Linode)"],
  [132203, "Tencent Cloud"],
  [197540, "netcup"],
  [202425, "IP Volume"],
  [212238, "Datacamp (CDN77)"],
  [213230, "Hetzner"],
  [396982, "Google Cloud"],
]);

/**
 * Words that, in the IP's organisation name, point to a data centre, VPN or
 * proxy. Matched case-insensitively on word boundaries.
 */
export const HOSTING_ORG_KEYWORDS: readonly string[] = [
  "amazon",
  "aws",
  "azure",
  "google cloud",
  "digitalocean",
  "linode",
  "akamai",
  "vultr",
  "choopa",
  "ovh",
  "hetzner",
  "contabo",
  "scaleway",
  "leaseweb",
  "oracle cloud",
  "alibaba",
  "tencent cloud",
  "m247",
  "datacamp",
  "hostinger",
  "hosting",
  "hoster",
  "datacenter",
  "data center",
  "data centre",
  "colocation",
  "dedicated server",
  "server",
  "servers",
  "vps",
  "vpn",
  "proxy",
  "tor exit",
];
