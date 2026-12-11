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
    role_id, pseudo, first_name, name, email, password_hash,
    longitude, latitude, user_address, search_radius_km
)
VALUES
    (1, 'AdminPseudo', 'AdminFirstName', 'AdminName', 'admin@example.com',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.3517, 50.8503, 'rue du code', 10),
    (2, 'UserPseudo', 'UserFirstName', 'UserName', 'user@example.com',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.8675, 50.4674, 'rue du code', 23),
    (2, 'Alice', 'Alice', 'Dubois', 'a@ex.test',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.6089, 50.7167, 'Wavre', 15),
    (2, 'Bob', 'Robert', 'Martin', 'b@ex.test',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.8675, 50.4674, 'Namur', 20),
    (2, 'Charlie', 'Charles', 'Lambert', 'c@ex.test',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.3517, 50.8503, 'Bruxelles', 30),
    (2, 'Diana', 'Diana', 'Moreau', 'd@ex.test',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.6140, 50.6681, 'Louvain-la-Neuve', 10),
    (2, 'Emma', 'Emma', 'Laurent', 'e@ex.test',
     '$argon2id$v=19$m=65536,t=3,p=4$qh4zWN4xlS0vxrRjhrtBCw$hsYPPre3LNA8aOl7QEeTJZSzeJrUYqz2aMXqMjLgCuQ',
     4.8700, 50.4600, 'Jambes', 25);

CREATE TABLE category (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    label VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255) NOT NULL,
    icon VARCHAR(100) NOT NULL,
    icon_color VARCHAR(7) NOT NULL,
    icon_background VARCHAR(7) NOT NULL
);

INSERT INTO category (label, description, icon, icon_color, icon_background)
VALUES
    ('Événement', 'Fête des voisins, vide-grenier, ruelle festive', 'people-outline', '#D16255', '#FBECE9'),
    ('Activité', 'Cours de yoga, club lecture, atelier pain', 'book-outline', '#DCA43C', '#FCF5E7'),
    ('Service', 'Aide au jardinage, garde d''animaux, courses', 'briefcase-outline', '#43836A', '#E8F3ED'),
    ('Entraide', 'Perte d''objet, besoin d''un outil en urgence', 'information-circle-outline', '#508FCC', '#EAF2FC'),
    ('Soirée jeux', 'Jeux de société, cartes, rires partagés', 'game-controller-outline', '#9552B2', '#F3EAF8'),
    ('Moment festif', 'Apéro improvisé, barbecue de quartier', 'sparkles-outline', '#D16255', '#FBECE9'),
    ('Objet à donner', 'Donnez une seconde vie à vos affaires', 'gift-outline', '#DCA43C', '#FCF5E7');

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
    user_id, category_id, title, description, event_start_at, event_end_at,
    longitude, latitude, event_address, max_participants, nb_participations, cover_image
)
VALUES
    (1, 1, 'Soccer Match', 'Join us for a friendly soccer match!',
     '2026-12-10 14:00:00', '2026-12-30 17:00:00',
     4.8675, 50.4674, 'rue du code', 20, 1, '/backend/src/assets/images/sport_icon.svg'),
    (2, 2, 'Live Concert', 'Experience an amazing live concert!',
     '2026-12-15 19:00:00', '2026-12-15 23:00:00',
     4.3517, 50.8503, 'rue du code', 100, 1, '/backend/src/assets/images/music_icon.svg'),
    (2, 3, 'Food Festival', 'Taste delicious food from around the world!',
     '2026-12-20 10:00:00', '2026-12-20 20:00:00',
     5.5797, 50.6326, 'rue du code', 50, 4, '/backend/src/assets/images/food_icon.svg'),
    (3, 1, 'Fête des voisins', 'Rencontrons-nous autour d''un repas convivial.',
     CURRENT_DATE + INTERVAL '5 days 12 hours', CURRENT_DATE + INTERVAL '5 days 18 hours',
     4.6089, 50.7167, 'Wavre', 30, 3, NULL),
    (4, 2, 'Atelier cuisine', 'Apprenons ensemble à préparer des plats italiens.',
     CURRENT_DATE + INTERVAL '6 days 14 hours', CURRENT_DATE + INTERVAL '6 days 17 hours',
     4.8675, 50.4674, 'Namur', 8, 2, NULL),
    (5, 3, 'Aide au jardinage', 'Je propose mon aide pour entretenir votre jardin.',
     CURRENT_DATE + INTERVAL '7 days 9 hours', CURRENT_DATE + INTERVAL '7 days 12 hours',
     4.3517, 50.8503, 'Bruxelles', 2, 2, NULL),
    (6, 4, 'Recherche de bénévoles', 'Aidons les habitants à nettoyer les espaces publics.',
     CURRENT_DATE + INTERVAL '8 days 10 hours', CURRENT_DATE + INTERVAL '8 days 16 hours',
     4.6140, 50.6681, 'Louvain-la-Neuve', 15, 2, NULL),
    (7, 5, 'Soirée jeux de société', 'Venez découvrir de nouveaux jeux de société.',
     CURRENT_DATE + INTERVAL '9 days 18 hours', CURRENT_DATE + INTERVAL '9 days 23 hours',
     4.8700, 50.4600, 'Jambes', 6, 3, NULL),
    (3, 6, 'Barbecue de quartier', 'Partageons un repas en plein air.',
     CURRENT_DATE + INTERVAL '10 days 12 hours', CURRENT_DATE + INTERVAL '10 days 17 hours',
     4.6089, 50.7167, 'Wavre', 20, 2, NULL),
    (4, 7, 'Livres à donner', 'Je donne plusieurs romans en bon état.',
     CURRENT_DATE + INTERVAL '11 days 10 hours', CURRENT_DATE + INTERVAL '11 days 12 hours',
     4.8675, 50.4674, 'Namur', 5, 0, NULL),
    (5, 2, 'Balade au parc', 'Une promenade tranquille entre voisins.',
     CURRENT_DATE + INTERVAL '12 days 14 hours', CURRENT_DATE + INTERVAL '12 days 16 hours',
     4.3517, 50.8503, 'Bruxelles', 12, 1, NULL);

CREATE TABLE participation (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    user_id INTEGER NOT NULL REFERENCES "user"(id),
    publication_id INTEGER NOT NULL REFERENCES publication(id) ON DELETE CASCADE,
    joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (user_id, publication_id)
);

INSERT INTO participation (user_id, publication_id, joined_at)
VALUES
    (1, 1, '2026-12-01 10:00:00'),
    (2, 2, '2026-12-02 11:30:00'),
    (2, 3, '2026-12-03 09:15:00'),
    (3, 3, '2026-12-04 10:00:00'),
    (4, 3, '2026-12-05 11:00:00'),
    (5, 3, '2026-12-06 12:00:00'),
    (4, 4, CURRENT_TIMESTAMP),
    (5, 4, CURRENT_TIMESTAMP),
    (6, 4, CURRENT_TIMESTAMP),
    (2, 5, CURRENT_TIMESTAMP),
    (7, 5, CURRENT_TIMESTAMP),
    (3, 6, CURRENT_TIMESTAMP),
    (6, 6, CURRENT_TIMESTAMP),
    (3, 7, CURRENT_TIMESTAMP),
    (7, 7, CURRENT_TIMESTAMP),
    (2, 8, CURRENT_TIMESTAMP),
    (4, 8, CURRENT_TIMESTAMP),
    (5, 8, CURRENT_TIMESTAMP),
    (6, 9, CURRENT_TIMESTAMP),
    (7, 9, CURRENT_TIMESTAMP),
    (3, 11, CURRENT_TIMESTAMP);