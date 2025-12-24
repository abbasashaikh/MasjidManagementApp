# 故障排除指南 (Troubleshooting Guide)

## 常见问题和解决方案

### 1. "useNavigate() may be used only in the context of a Router component" 错误

**问题描述**: 在启动应用时看到此错误。

**原因**: 这通常是由于浏览器缓存了旧版本的代码。

**解决方案**:
1. 完全刷新浏览器页面 (Ctrl+Shift+R 或 Cmd+Shift+R)
2. 清除浏览器缓存
3. 重启开发服务器:
   ```bash
   # 停止当前服务器 (Ctrl+C)
   # 然后重新启动
   pnpm dev
   ```

### 2. 登录后页面空白

**可能原因**:
- 数据库连接问题
- Supabase 凭据配置错误
- 用户角色未正确设置

**解决方案**:
1. 检查 `.env` 文件中的 Supabase 配置
2. 打开浏览器开发者工具 (F12) 查看控制台错误
3. 确认 Supabase 项目正在运行
4. 检查网络请求是否成功

### 3. 无法创建新用户

**可能原因**:
- 用户名格式不正确
- 数据库权限问题

**解决方案**:
1. 确保用户名只包含字母、数字和下划线
2. 检查 Supabase 数据库的 RLS 策略是否正确启用
3. 查看浏览器控制台的详细错误信息

### 4. 角色权限问题

**问题描述**: 用户无法访问某些页面或功能。

**解决方案**:
1. 以 Super Admin 身份登录
2. 进入"管理面板" (Admin Panel)
3. 在"用户管理"标签中检查并更新用户角色
4. 确认用户角色设置正确:
   - Super Admin: 完全访问权限
   - Admin: 管理成员、交易、活动等
   - Teacher: 管理学生和考勤
   - Member: 仅查看个人信息
   - Auditor: 只读访问所有数据

### 5. 数据未显示

**可能原因**:
- 数据库中没有数据
- API 调用失败
- 权限不足

**解决方案**:
1. 检查浏览器控制台是否有错误
2. 确认用户已登录且有适当权限
3. 在 Supabase 仪表板中检查数据库表
4. 验证 RLS 策略允许当前用户访问数据

### 6. 样式显示异常

**可能原因**:
- CSS 未正确加载
- Tailwind 配置问题

**解决方案**:
1. 清除浏览器缓存
2. 重启开发服务器
3. 检查 `src/index.css` 是否正确导入
4. 运行 `pnpm install` 确保所有依赖已安装

## 开发调试技巧

### 查看详细日志
打开浏览器开发者工具 (F12):
- **Console**: 查看 JavaScript 错误和日志
- **Network**: 检查 API 请求和响应
- **Application**: 查看本地存储和会话数据

### 检查数据库状态
1. 登录 Supabase 仪表板
2. 进入 "Table Editor" 查看数据
3. 进入 "Authentication" 查看用户列表
4. 进入 "Database" > "Policies" 检查 RLS 策略

### 验证 API 调用
在浏览器控制台中测试 API:
```javascript
// 检查 Supabase 连接
import { supabase } from './db/supabase';
const { data, error } = await supabase.from('profiles').select('*');
console.log(data, error);
```

## 性能优化建议

1. **首次加载慢**: 
   - 检查网络连接
   - Supabase 可能需要冷启动时间

2. **页面切换慢**:
   - 检查是否有大量数据加载
   - 考虑添加分页功能

3. **图片加载慢**:
   - 优化图片大小
   - 使用适当的图片格式

## 获取帮助

如果问题仍未解决:

1. **检查日志**: 查看浏览器控制台的完整错误堆栈
2. **验证配置**: 确认所有环境变量正确设置
3. **测试连接**: 确认可以访问 Supabase 项目
4. **查看文档**: 参考 `IMPLEMENTATION_GUIDE.md` 了解系统架构

## 重置系统

如果需要完全重置:

```bash
# 1. 停止开发服务器
# 2. 清除 node_modules 和重新安装
rm -rf node_modules
pnpm install

# 3. 重启开发服务器
pnpm dev
```

**注意**: 这不会影响 Supabase 数据库中的数据。如需重置数据库，请在 Supabase 仪表板中手动操作。
