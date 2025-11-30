CREATE DATABASE IF NOT EXISTS db_task;
USE db_task;

-- Users Table
CREATE TABLE IF NOT EXISTS Users (
    id INTEGER NOT NULL auto_increment, 
    username VARCHAR(255) NOT NULL UNIQUE, 
    password VARCHAR(255) NOT NULL, 
    createdAt DATETIME NOT NULL, 
    updatedAt DATETIME NOT NULL, 
    PRIMARY KEY (id)
);

-- Lists Table
CREATE TABLE IF NOT EXISTS Lists (
    id INTEGER NOT NULL auto_increment, 
    name VARCHAR(255) NOT NULL, 
    createdAt DATETIME NOT NULL, 
    updatedAt DATETIME NOT NULL, 
    UserId INTEGER, 
    PRIMARY KEY (id),
    FOREIGN KEY (UserId) REFERENCES Users (id) ON DELETE SET NULL ON UPDATE CASCADE
);

-- Tasks Table
CREATE TABLE IF NOT EXISTS Tasks (
    id INTEGER NOT NULL auto_increment, 
    title VARCHAR(255) NOT NULL, 
    description TEXT,
    completed TINYINT(1) DEFAULT 0, 
    dueDate DATE,
    dueTime TIME,
    isAllDay TINYINT(1) DEFAULT 0,
    createdAt DATETIME NOT NULL, 
    updatedAt DATETIME NOT NULL, 
    UserId INTEGER, 
    ListId INTEGER,
    PRIMARY KEY (id), 
    FOREIGN KEY (UserId) REFERENCES Users (id) ON DELETE SET NULL ON UPDATE CASCADE,
    FOREIGN KEY (ListId) REFERENCES Lists (id) ON DELETE SET NULL ON UPDATE CASCADE
);
