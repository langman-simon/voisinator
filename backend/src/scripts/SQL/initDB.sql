DROP TABLE IF EXISTS participation;
DROP TABLE IF EXISTS publication;
DROP TABLE IF EXISTS category;
DROP TABLE IF EXISTS "user";
DROP TABLE IF EXISTS role;


CREATE TABLE role (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    label VARCHAR(30) NOT NULL UNIQUE
);

INSERT INTO role (label)
VALUES
    ('admin'),
    ('user');


CREATE TABLE "user" (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    role_id INTEGER NOT NULL REFERENCES role(id),
    pseudo VARCHAR(50) NOT NULL,
    first_name VARCHAR(50) NOT NULL,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    user_address VARCHAR(255) NOT NULL,
    search_radius_km INTEGER NOT NULL CHECK (search_radius_km >= 0),
    created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

INSERT INTO "user" (
    role_id,
    pseudo,
    first_name,
    name,
    email,
    password_hash,
    longitude,
    latitude,
    user_address,
    search_radius_km
)
VALUES
    (
        1,
        'AdminPseudo',
        'AdminFirstName',
        'AdminName',
        'admin@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
        4.3517,
        50.8503,
        'rue du code',
        10
    ),
    (
        2,
        'UserPseudo',
        'UserFirstName',
        'UserName',
        'user@example.com',
        '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
        4.8675,
        50.4674,
        'rue du code',
        23
    );


CREATE TABLE category (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    label VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255) NOT NULL,
    icon VARCHAR(100) NOT NULL,
    icon_color VARCHAR(7) NOT NULL,
    icon_background VARCHAR(7) NOT NULL
);

INSERT INTO category (
    label,
    description,
    icon,
    icon_color,
    icon_background
)
VALUES
    (
        'Événement',
        'Fête des voisins, vide-grenier, ruelle festive',
        'people-outline',
        '#D16255',
        '#FBECE9'
    ),
    (
        'Activité',
        'Cours de yoga, club lecture, atelier pain',
        'book-outline',
        '#DCA43C',
        '#FCF5E7'
    ),
    (
        'Service',
        'Aide au jardinage, garde d''animaux, courses',
        'briefcase-outline',
        '#43836A',
        '#E8F3ED'
    ),
    (
        'Entraide',
        'Perte d''objet, besoin d''un outil en urgence',
        'information-circle-outline',
        '#508FCC',
        '#EAF2FC'
    ),
    (
        'Soirée jeux',
        'Jeux de société, cartes, rires partagés',
        'game-controller-outline',
        '#9552B2',
        '#F3EAF8'
    ),
    (
        'Moment festif',
        'Apéro improvisé, barbecue de quartier',
        'sparkles-outline',
        '#D16255',
        '#FBECE9'
    ),
    (
        'Objet à donner',
        'Donnez une seconde vie à vos affaires',
        'gift-outline',
        '#DCA43C',
        '#FCF5E7'
    );


CREATE TABLE publication (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id INTEGER NOT NULL REFERENCES "user"(id),
    category_id INTEGER NOT NULL REFERENCES category(id),
    title VARCHAR(100) NOT NULL,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    event_start_at TIMESTAMP NOT NULL,
    event_end_at TIMESTAMP NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    latitude DOUBLE PRECISION NOT NULL,
    event_address VARCHAR(255) NOT NULL,
    max_participants INTEGER NOT NULL CHECK (max_participants > 0),
    nb_participations INTEGER NOT NULL DEFAULT 0 CHECK (nb_participations >= 0),
    cover_image VARCHAR(255),

    CHECK (event_end_at >= event_start_at)
);

INSERT INTO publication (
    user_id,
    category_id,
    title,
    description,
    event_start_at,
    event_end_at,
    longitude,
    latitude,
    event_address,
    max_participants,
    nb_participations,
    cover_image
)
VALUES
    (
        1,
        1,
        'Soccer Match',
        'Join us for a friendly soccer match!',
        '2026-12-10 14:00:00',
        '2026-12-10 17:00:00',
        4.8675,
        50.4674,
        'rue du code',
        20,
        1,
        '/backend/src/assets/images/sport_icon.svg'
    ),
    (
        2,
        2,
        'Live Concert',
        'Experience an amazing live concert!',
        '2026-12-15 19:00:00',
        '2026-12-15 23:00:00',
        4.3517,
        50.8503,
        'rue du code',
        100,
        0,
        '/backend/src/assets/images/music_icon.svg'
    ),
    (
        2,
        3,
        'Food Festival',
        'Taste delicious food from around the world!',
        '2026-12-20 10:00:00',
        '2026-12-20 20:00:00',
        5.5797,
        50.6326,
        'rue du code',
        50,
        4,
        '/backend/src/assets/images/food_icon.svg'
    );


CREATE TABLE participation (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id INTEGER NOT NULL REFERENCES "user"(id),
    publication_id INTEGER NOT NULL REFERENCES publication(id),
    joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    
    UNIQUE (user_id, publication_id)
);

INSERT INTO participation (
    user_id,
    publication_id,
    joined_at
)
VALUES
    (
        1,
        1,
        '2026-12-01 10:00:00'
    ),
    (
        2,
        2,
        '2026-12-02 11:30:00'
    ),
    (
        2,
        3,
        '2026-12-03 09:15:00'
    );