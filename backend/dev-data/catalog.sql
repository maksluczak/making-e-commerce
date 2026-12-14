-- Development data only

insert into categories (id, name, slug) values
    ('10000000-0000-0000-0000-000000000001', 'Koszulki', 'koszulki'),
    ('10000000-0000-0000-0000-000000000002', 'Bluzy', 'bluzy'),
    ('10000000-0000-0000-0000-000000000003', 'Spodnie', 'spodnie'),
    ('10000000-0000-0000-0000-000000000004', 'Skarpetki', 'skarpetki')
on conflict do nothing;

insert into products (id, name, slug, description, gender, price, popularity, is_active, created_at, category_id) values
    ('20000000-0000-0000-0000-000000000001', 'Bluza z kapturem Basic', 'bluza-z-kapturem-basic', 'Bawełniana bluza oversize z kapturem.', 'Unisex', 199.99, 10, true, now(), '10000000-0000-0000-0000-000000000002'),
    ('20000000-0000-0000-0000-000000000002', 'Koszulka Classic', 'koszulka-classic', 'Klasyczna koszulka z bawełny organicznej.', 'Female', 79.00, 25, true, now(), '10000000-0000-0000-0000-000000000001'),
    ('20000000-0000-0000-0000-000000000003', 'Spodnie Chino', 'spodnie-chino', 'Spodnie chino o prostym kroju.', 'Male', 249.00, 5, true, now(), '10000000-0000-0000-0000-000000000003')
on conflict do nothing;

insert into product_colors (id, name, slug, hex_code, sort_order, product_id) values
    ('30000000-0000-0000-0000-000000000001', 'Czarny', 'czarny', '#000000', 0, '20000000-0000-0000-0000-000000000001'),
    ('30000000-0000-0000-0000-000000000002', 'Szary', 'szary', '#8a8a8a', 1, '20000000-0000-0000-0000-000000000001'),
    ('30000000-0000-0000-0000-000000000003', 'Biały', 'bialy', '#ffffff', 0, '20000000-0000-0000-0000-000000000002'),
    ('30000000-0000-0000-0000-000000000004', 'Beżowy', 'bezowy', '#d8c3a5', 0, '20000000-0000-0000-0000-000000000003')
on conflict do nothing;

insert into product_variants (id, size, stock, product_color_id) values
    ('40000000-0000-0000-0000-000000000001', 'S', 5, '30000000-0000-0000-0000-000000000001'),
    ('40000000-0000-0000-0000-000000000002', 'M', 0, '30000000-0000-0000-0000-000000000001'),
    ('40000000-0000-0000-0000-000000000003', 'L', 3, '30000000-0000-0000-0000-000000000001'),
    ('40000000-0000-0000-0000-000000000004', 'M', 7, '30000000-0000-0000-0000-000000000002'),
    ('40000000-0000-0000-0000-000000000005', 'S', 10, '30000000-0000-0000-0000-000000000003'),
    ('40000000-0000-0000-0000-000000000006', 'M', 10, '30000000-0000-0000-0000-000000000003'),
    ('40000000-0000-0000-0000-000000000007', '32', 4, '30000000-0000-0000-0000-000000000004')
on conflict do nothing;
