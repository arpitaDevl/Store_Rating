create database store_rating;

use store_rating;

create table user(
	id int auto_increment primary key,
    name varchar(60) not null,
    email varchar(255) not null unique,
    password varchar(255) not null,
    address varchar(400) not null,
	role enum('owner', 'user', 'admin') default 'user',
	created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp on update current_timestamp
);

create table stores(
	id int auto_increment primary key,
	name varchar(60) not null,
    email varchar(255) not null unique,
    address varchar(400) not null,
    owner_id int,
    created_at timestamp default current_timestamp
);

create table ratings(
	id int auto_increment primary key,
    rating int not null check(rating between 1 and 5),
    user_id int not null,
    message varchar(400),
    store_id int not null,
    created_at timestamp default current_timestamp,
    updated_at timestamp default current_timestamp on update current_timestamp,
    foreign key (store_id) references stores(id),
    foreign key (user_id) references user(id)
);

select * from user;
select * from ratings;
select * from stores;