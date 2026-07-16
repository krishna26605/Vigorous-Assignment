import { User } from "@/types/table";

// Helper to generate a realistic set of 50 users
const MOCK_USERS: User[] = [
  { id: "usr-1", name: "Alexander Wright", email: "alexander.wright@enterprise.com", role: "admin", status: "active", createdAt: "2026-01-15T08:30:00Z" },
  { id: "usr-2", name: "Beatrix Vance", email: "beatrix.vance@techcorp.io", role: "manager", status: "active", createdAt: "2026-01-18T14:22:00Z" },
  { id: "usr-3", name: "Charles Sterling", email: "charles.sterling@financehub.org", role: "user", status: "inactive", createdAt: "2026-02-01T09:15:00Z" },
  { id: "usr-4", name: "Diana Prince", email: "diana.prince@amazon.com", role: "manager", status: "pending", createdAt: "2026-02-05T17:45:00Z" },
  { id: "usr-5", name: "Ethan Hunt", email: "ethan.hunt@imf.gov", role: "admin", status: "active", createdAt: "2026-02-10T11:00:00Z" },
  { id: "usr-6", name: "Fiona Gallagher", email: "fiona.g@southside.co", role: "user", status: "inactive", createdAt: "2026-02-12T06:12:00Z" },
  { id: "usr-7", name: "George Clark", email: "george.clark@retailchain.com", role: "user", status: "active", createdAt: "2026-02-15T13:40:00Z" },
  { id: "usr-8", name: "Hannah Abbott", email: "hannah.a@hogwarts.edu", role: "manager", status: "active", createdAt: "2026-02-20T10:05:00Z" },
  { id: "usr-9", name: "Ian Malcolm", email: "ian.malcolm@jurassic.org", role: "user", status: "pending", createdAt: "2026-02-22T16:50:00Z" },
  { id: "usr-10", name: "Julia Roberts", email: "julia.r@hollywood.com", role: "admin", status: "active", createdAt: "2026-02-25T08:00:00Z" },
  { id: "usr-11", name: "Kevin Bacon", email: "kevin.bacon@sixdegrees.net", role: "user", status: "active", createdAt: "2026-03-01T14:30:00Z" },
  { id: "usr-12", name: "Lara Croft", email: "lara.croft@tombraider.co.uk", role: "manager", status: "active", createdAt: "2026-03-05T07:20:00Z" },
  { id: "usr-13", name: "Michael Scott", email: "michael.scott@dundermifflin.com", role: "manager", status: "inactive", createdAt: "2026-03-08T11:11:00Z" },
  { id: "usr-14", name: "Nina Williams", email: "nina.w@tekken.jp", role: "user", status: "pending", createdAt: "2026-03-10T22:15:00Z" },
  { id: "usr-15", name: "Oscar Martinez", email: "oscar.m@dundermifflin.com", role: "admin", status: "active", createdAt: "2026-03-12T09:00:00Z" },
  { id: "usr-16", name: "Pam Beesly", email: "pam.b@dundermifflin.com", role: "user", status: "active", createdAt: "2026-03-14T10:45:00Z" },
  { id: "usr-17", name: "Quentin Tarantino", email: "quentin.t@pulpfiction.com", role: "manager", status: "active", createdAt: "2026-03-18T18:30:00Z" },
  { id: "usr-18", name: "Rachel Green", email: "rachel.g@ralphlauren.com", role: "user", status: "active", createdAt: "2026-03-20T12:00:00Z" },
  { id: "usr-19", name: "Steve Rogers", email: "steve.rogers@avengers.org", role: "admin", status: "active", createdAt: "2026-03-22T08:00:00Z" },
  { id: "usr-20", name: "Tony Stark", email: "tony.stark@starkindustries.com", role: "admin", status: "active", createdAt: "2026-03-24T06:00:00Z" },
  { id: "usr-21", name: "Ursula Buffay", email: "ursula.b@restaurant.com", role: "user", status: "inactive", createdAt: "2026-03-26T15:10:00Z" },
  { id: "usr-22", name: "Victor Von Doom", email: "victor.doom@latveria.gov", role: "admin", status: "pending", createdAt: "2026-03-28T13:00:00Z" },
  { id: "usr-23", name: "Wanda Maximoff", email: "wanda.m@westview.org", role: "user", status: "active", createdAt: "2026-03-30T10:30:00Z" },
  { id: "usr-24", name: "Xavier Charles", email: "xavier@xmansion.edu", role: "manager", status: "active", createdAt: "2026-04-01T09:00:00Z" },
  { id: "usr-25", name: "Youssef Nabil", email: "youssef.n@cairoart.eg", role: "user", status: "active", createdAt: "2026-04-03T11:55:00Z" },
  { id: "usr-26", name: "Zoe Saldana", email: "zoe.s@pandora.com", role: "user", status: "active", createdAt: "2026-04-05T14:40:00Z" },
  { id: "usr-27", name: "Bruce Wayne", email: "bruce.wayne@waynecorp.com", role: "admin", status: "active", createdAt: "2026-04-08T23:59:00Z" },
  { id: "usr-28", name: "Clark Kent", email: "clark.kent@dailyplanet.com", role: "user", status: "active", createdAt: "2026-04-10T08:00:00Z" },
  { id: "usr-29", name: "Barry Allen", email: "barry.allen@ccpd.gov", role: "user", status: "active", createdAt: "2026-04-12T07:15:00Z" },
  { id: "usr-30", name: "Arthur Curry", email: "arthur.curry@atlantis.org", role: "manager", status: "inactive", createdAt: "2026-04-14T11:00:00Z" },
  { id: "usr-31", name: "Hal Jordan", email: "hal.jordan@ferriaerospace.com", role: "user", status: "pending", createdAt: "2026-04-16T12:30:00Z" },
  { id: "usr-32", name: "Oliver Queen", email: "oliver.queen@queenindustries.com", role: "admin", status: "active", createdAt: "2026-04-18T16:00:00Z" },
  { id: "usr-33", name: "Selina Kyle", email: "selina.kyle@gothamcats.org", role: "user", status: "active", createdAt: "2026-04-20T03:00:00Z" },
  { id: "usr-34", name: "Harvey Dent", email: "harvey.dent@gothamda.gov", role: "manager", status: "inactive", createdAt: "2026-04-22T10:00:00Z" },
  { id: "usr-35", name: "Peter Parker", email: "peter.parker@dailybugle.com", role: "user", status: "active", createdAt: "2026-04-24T09:00:00Z" },
  { id: "usr-36", name: "Gwen Stacy", email: "gwen.stacy@empirestate.edu", role: "manager", status: "active", createdAt: "2026-04-26T11:45:00Z" },
  { id: "usr-37", name: "Miles Morales", email: "miles.morales@brooklynvision.edu", role: "user", status: "active", createdAt: "2026-04-28T15:20:00Z" },
  { id: "usr-38", name: "Otto Octavius", email: "otto.o@oscop.com", role: "admin", status: "pending", createdAt: "2026-04-30T14:00:00Z" },
  { id: "usr-39", name: "Norman Osborn", email: "norman.osborn@oscop.com", role: "admin", status: "active", createdAt: "2026-05-02T10:10:00Z" },
  { id: "usr-40", name: "Harry Osborn", email: "harry.osborn@oscop.com", role: "user", status: "inactive", createdAt: "2026-05-04T12:00:00Z" },
  { id: "usr-41", name: "Jean Grey", email: "jean.grey@xmansion.edu", role: "manager", status: "active", createdAt: "2026-05-06T09:30:00Z" },
  { id: "usr-42", name: "Logan Howlett", email: "logan@weaponx.ca", role: "user", status: "active", createdAt: "2026-05-08T05:00:00Z" },
  { id: "usr-43", name: "Scott Summers", email: "scott.s@xmansion.edu", role: "manager", status: "active", createdAt: "2026-05-10T08:15:00Z" },
  { id: "usr-44", name: "Oren Ishii", email: "oren.ishii@tokyounderworld.jp", role: "admin", status: "inactive", createdAt: "2026-05-12T22:00:00Z" },
  { id: "usr-45", name: "Beatrix Kiddo", email: "beatrix.kiddo@deadlyviper.com", role: "user", status: "active", createdAt: "2026-05-14T07:00:00Z" },
  { id: "usr-46", name: "Bill Law", email: "bill.l@assassins.org", role: "manager", status: "inactive", createdAt: "2026-05-16T18:00:00Z" },
  { id: "usr-47", name: "Elle Driver", email: "elle.driver@californiamountain.com", role: "user", status: "pending", createdAt: "2026-05-18T13:40:00Z" },
  { id: "usr-48", name: "Vernita Green", email: "vernita.g@copperhead.com", role: "user", status: "active", createdAt: "2026-05-20T10:15:00Z" },
  { id: "usr-49", name: "Sofie Fatale", email: "sofie.fatale@ishii-gumi.com", role: "manager", status: "active", createdAt: "2026-05-22T14:30:00Z" },
  { id: "usr-50", name: "Gogo Yubari", email: "gogo.yubari@ishii-gumi.com", role: "user", status: "active", createdAt: "2026-05-24T16:50:00Z" }
];

export interface FetchUsersParams {
  page: number;
  limit: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  role?: string;
  status?: string;
}

export async function fetchUsers(params: FetchUsersParams): Promise<{ data: User[]; totalRecords: number }> {
  // Simulate network delay to make loading and refetching states clearly visible
  await new Promise((resolve) => setTimeout(resolve, 800));

  let filtered = [...MOCK_USERS];

  // 1. Text Search across multiple fields
  if (params.search) {
    const searchLower = params.search.toLowerCase().trim();
    filtered = filtered.filter(
      (u) =>
        u.name.toLowerCase().includes(searchLower) ||
        u.email.toLowerCase().includes(searchLower)
    );
  }

  // 2. Custom Filtering (Role & Status)
  if (params.role) {
    filtered = filtered.filter((u) => u.role === params.role);
  }
  if (params.status) {
    filtered = filtered.filter((u) => u.status === params.status);
  }

  // 3. Server-side Sorting
  if (params.sortBy) {
    const field = params.sortBy as keyof User;
    const order = params.sortOrder === "desc" ? -1 : 1;
    
    filtered.sort((a, b) => {
      const aVal = a[field];
      const bVal = b[field];

      if (typeof aVal === "string" && typeof bVal === "string") {
        return aVal.localeCompare(bVal) * order;
      }
      
      // Fallback for non-string comparisons
      if (aVal < bVal) return -1 * order;
      if (aVal > bVal) return 1 * order;
      return 0;
    });
  }

  const totalRecords = filtered.length;

  // 4. Server-side Pagination
  const startIndex = (params.page - 1) * params.limit;
  const paginatedData = filtered.slice(startIndex, startIndex + params.limit);

  return {
    data: paginatedData,
    totalRecords,
  };
}
