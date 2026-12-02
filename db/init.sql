SET NAMES 'utf8mb4' COLLATE 'utf8mb4_unicode_ci';

create database if not exists moviesdb;
use moviesdb;

create table if not exists movies(
    id integer primary key auto_increment,
    title varchar(100) not null,
    director varchar(30) not null,
    genre varchar(30) not null,
    year integer not null
) ENGINE=InnoDB DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

insert into movies(title, director, genre, year) values
("Мумия", "Стивен Соммерс", "Ужасы/Приключения", 1999),
("Мумия возвращается", "Стивен Соммерс", "Ужасы/Приключения", 2001),
("Звездные войны 5: Империя наносит ответный удар", "Ирвин Кершнер", "Фантастика", 1980);