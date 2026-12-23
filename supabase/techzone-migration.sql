-- Techzone storefront migration. Run this in Supabase SQL Editor after the base schema.
-- This updates catalogue prices/discounts and enforces online card-only simulated checkout.
alter table public.orders drop constraint if exists orders_payment_method_check;
alter table public.orders add constraint orders_payment_method_check check (payment_method = 'card');

update public.products set discount_percent = 10;

update public.products set price_cents = case slug
  when 'playstation-5-slim-disc-edition-1tb' then 400000
  when 'playstation-5-pro-2tb' then 700000
  when 'xbox-series-x-1tb' then 450000
  when 'nintendo-switch-2' then 400000
  when 'apple-iphone-11-64gb-used' then 120000
  when 'apple-iphone-17-pro-256gb' then 800000
  when 'apple-iphone-xr-64gb-used' then 70000
  when 'titan-high-performance-gaming-pc' then 1200000
  when 'vector-mid-range-gaming-pc' then 700000
  else price_cents end
where slug in (
  'playstation-5-slim-disc-edition-1tb','playstation-5-pro-2tb','xbox-series-x-1tb',
  'nintendo-switch-2','apple-iphone-11-64gb-used','apple-iphone-17-pro-256gb',
  'apple-iphone-xr-64gb-used','titan-high-performance-gaming-pc','vector-mid-range-gaming-pc'
);

insert into public.products
(slug,name,category,subcategory,brand,model,condition,price_cents,discount_percent,stock,stock_verified,available,storage,description,specs,images,featured,popular,is_new)
values
('apple-iphone-18-pro','Apple iPhone 18 Pro','phones','Apple','Apple','iPhone 18 Pro','new',1089900,10,0,false,true,'256GB','Sample listing only. Confirm specifications, availability and final price before accepting orders.','{"Model":"iPhone 18 Pro sample listing","Storage":"256GB"}'::jsonb,'{}'::text[],true,false,true),
('apple-iphone-18-pro-max','Apple iPhone 18 Pro Max','phones','Apple','Apple','iPhone 18 Pro Max','new',1189900,10,0,false,true,'256GB','Sample listing only. Confirm specifications, availability and final price before accepting orders.','{"Model":"iPhone 18 Pro Max sample listing","Storage":"256GB"}'::jsonb,'{}'::text[],true,false,true),
('apple-iphone-duo','Apple iPhone Duo','phones','Apple','Apple','iPhone Duo','new',1849900,10,0,false,true,null,'Concept/sample listing only. Product details and pricing require confirmation.','{"Model":"Concept/sample listing"}'::jsonb,'{}'::text[],false,false,true)
on conflict (slug) do update set
  name=excluded.name, price_cents=excluded.price_cents, discount_percent=excluded.discount_percent,
  stock=0, stock_verified=false, description=excluded.description, specs=excluded.specs;

insert into public.settings (id,data) values (1,
'{"storeName":"Techzone","delivery":[{"id":"east-west","label":"East-West Corridor delivery","feeCents":5000,"enabled":true},{"id":"central-south","label":"Central and South Trinidad delivery","feeCents":7000,"enabled":true},{"id":"tobago","label":"Tobago delivery","feeCents":12000,"enabled":true}],"payments":{"card":true,"bank":false,"cod":false,"bankInstructions":""}}'::jsonb)
on conflict (id) do update set data = public.settings.data || excluded.data;
