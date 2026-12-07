// API 调用

// 获取一言数据
export async function getHitokoto() {
  const res = await fetch("https://v1.hitokoto.cn", {
    // 避免第三方接口无响应时长时间挂起
    signal: AbortSignal.timeout(5000),
  });
  if (!res.ok) {
    throw new Error(`Hitokoto request failed: ${res.status}`);
  }
  return await res.json();
}
