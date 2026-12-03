-- Same tables as the original JoshSite PostgreSQL database, with clearer names.
CREATE TABLE users (
    id            BIGSERIAL PRIMARY KEY,
    username      VARCHAR(100) NOT NULL UNIQUE,
    name          VARCHAR(200) NOT NULL,
    password_hash VARCHAR(100) NOT NULL
);

CREATE TABLE blog (
    id        BIGSERIAL PRIMARY KEY,
    title     VARCHAR(300) NOT NULL,
    content   TEXT         NOT NULL,
    post_date TIMESTAMP WITH TIME ZONE NOT NULL
);

CREATE INDEX blog_post_date_idx ON blog (post_date);

CREATE TABLE events (
    id         BIGSERIAL PRIMARY KEY,
    name       VARCHAR(300)  NOT NULL,
    location   VARCHAR(300)  NOT NULL DEFAULT '',
    link       VARCHAR(2000) NOT NULL DEFAULT '',
    multi_day  BOOLEAN       NOT NULL DEFAULT FALSE,
    start_date TIMESTAMP     NOT NULL,
    end_date   TIMESTAMP     NOT NULL
);

CREATE INDEX events_end_date_idx ON events (end_date);
