const { createClient } = require('@supabase/supabase-js');
const path = require('path');
require('dotenv').config({ path: path.resolve(process.cwd(), '.env.local') });

// Supabase配置
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('缺少 Supabase 配置：请在 .env.local 中设置 NEXT_PUBLIC_SUPABASE_URL 和 SUPABASE_SERVICE_KEY');
}

const supabase = createClient(supabaseUrl, supabaseServiceKey);

async function checkRawData() {
  try {
    // 使用原始SQL查询
    const { data, error } = await supabase.rpc('exec_sql', {
      sql: 'SELECT * FROM favorites WHERE user_id = \'12345678-1234-1234-1234-123456789abc\''
    });
    
    console.log('Raw SQL query result:', data);
    console.log('Raw SQL query error:', error);
    
    // 检查表结构
    const { data: tableInfo, error: tableError } = await supabase.rpc('exec_sql', {
      sql: 'SELECT column_name, data_type FROM information_schema.columns WHERE table_name = \'favorites\''
    });
    
    console.log('Table structure:', tableInfo);
    console.log('Table structure error:', tableError);
    
  } catch (error) {
    console.error('Error checking raw data:', error);
  }
}

checkRawData();