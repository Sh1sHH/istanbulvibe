// URL encode password for DATABASE_URL
const password = 'Kuzyaka7811';
const encodedPassword = encodeURIComponent(password);

console.log('Original password:', password);
console.log('URL encoded password:', encodedPassword);
console.log('');
console.log('DATABASE_URL should be:');
console.log(`postgresql://postgres:${encodedPassword}@db.guomljuicahkvnnrzqga.supabase.co:5432/postgres`);