const mysql = require('mysql2');
const dotenv = require('dotenv');
const path = require('path');

// Load env vars
dotenv.config({ path: path.join(__dirname, '.env') });

console.log('Testing MySQL Connection...');
console.log(`Host: ${process.env.DB_HOST}`);
console.log(`User: ${process.env.DB_USER}`);
console.log(`Database: ${process.env.DB_NAME}`);
console.log('Password: [HIDDEN]');

const connection = mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || 'pass123',
    database: process.env.DB_NAME || 'db_task'
});

connection.connect((err) => {
    if (err) {
        console.error('\n❌ Connection Failed!');
        console.error('Error Code:', err.code);
        console.error('Error Message:', err.message);

        if (err.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('\n💡 Tip: Check your DB_USER and DB_PASS in the .env file.');
        } else if (err.code === 'ECONNREFUSED') {
            console.log('\n💡 Tip: Make sure your MySQL server is running on the correct host/port.');
        } else if (err.code === 'ER_BAD_DB_ERROR') {
            console.log(`\n💡 Tip: The database "${process.env.DB_NAME}" does not exist. Run "CREATE DATABASE ${process.env.DB_NAME};" in MySQL.`);
        }
    } else {
        console.log('\n✅ Connection Successful!');
    }
    connection.end();
});
