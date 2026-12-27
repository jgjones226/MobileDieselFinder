create table if not exists shop_submissions (
  id integer primary key autoincrement,
  created_at text not null default (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  shop_name text not null,
  contact_name text not null,
  phone text not null,
  email text not null,
  coverage text not null,
  services text not null,
  listing_tier text not null,
  notes text not null default '',
  status text not null default 'pending'
);

create index if not exists shop_submissions_created_at_idx
  on shop_submissions (created_at desc);
