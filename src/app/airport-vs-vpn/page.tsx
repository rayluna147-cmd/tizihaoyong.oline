import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/site';
import { buildBreadcrumbJsonLd } from '@/lib/jsonld';
import { JsonLd } from '@/components/JsonLd';

export const metadata: Metadata = {
  title: '机场和 VPN 有什么区别？协议、速度、分流与适用场景全面对比',
  description:
    '深度解析代理机场与传统商业 VPN 的核心差异：从底层协议、规则分流、客户端生态、价格结构到适用人群，帮你做出更合理的选择。',
  alternates: { canonical: `${SITE_CONFIG.domain}/airport-vs-vpn/` },
};

export default function AirportVsVpnPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-4 py-14 lg:px-8 space-y-10">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: '首页', url: '/' },
          { name: '机场与VPN对比', url: '/airport-vs-vpn/' },
        ])}
      />

      <div className="border-b border-[#C7CCD2]/15 pb-8">
        <div className="font-mono text-xs tracking-[0.22em] text-[#858B93]">COMPARISON // ARCHITECTURE</div>
        <h1 className="mt-2 text-chrome text-3xl font-bold sm:text-4xl">机场和 VPN 有什么区别？</h1>
        <p className="mt-3 text-sm text-[#C7CCD2]">
          结论先行：面向中文跨境访问场景，机场（基于 Shadowsocks / VMess / VLESS / Trojan 等代理协议）在规则分流、国内直连与价格门槛上通常更具灵活性；传统海外商业 VPN 则主打全局加密隧道与独立品牌客户端。
        </p>
      </div>

      <div className="overflow-x-auto border border-[#C7CCD2]/15 bg-[#0D0F12]">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-[#C7CCD2]/15 bg-[#17191D] font-mono text-[#F0F2F4]">
            <tr>
              <th className="px-4 py-3">对比维度</th>
              <th className="px-4 py-3">代理机场（Airport）</th>
              <th className="px-4 py-3">传统商业 VPN</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#C7CCD2]/10 text-[#C7CCD2]">
            <tr>
              <td className="px-4 py-3 font-semibold text-[#F0F2F4]">底层协议</td>
              <td className="px-4 py-3">Shadowsocks / VMess / VLESS / Trojan / Hysteria2 等</td>
              <td className="px-4 py-3">OpenVPN / WireGuard / IKEv2 等</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#F0F2F4]">分流能力</td>
              <td className="px-4 py-3">通过 Clash / v2ray / Shadowrocket 实现精细域名与 IP 分流</td>
              <td className="px-4 py-3">多为全局隧道，部分支持简单应用级分流</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#F0F2F4]">计费方式</td>
              <td className="px-4 py-3">按月流量包（如 15–25 元/月 50–120GB）</td>
              <td className="px-4 py-3">通常不限流量，但月付单价较高或需按年订阅</td>
            </tr>
            <tr>
              <td className="px-4 py-3 font-semibold text-[#F0F2F4]">上手难度</td>
              <td className="px-4 py-3">需安装第三方客户端并导入订阅链接</td>
              <td className="px-4 py-3">安装官方 App 登录即可一键连接</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="noir-prose">
        <h2>进一步阅读</h2>
        <p>
          想了解更详细的协议原理与选型建议，请阅读长文{' '}
          <Link href="/articles/airport-vs-vpn-guide/">《机场和 VPN 有什么区别：完整对比与选择建议》</Link>，或直接前往{' '}
          <Link href="/airport-recommend/">机场推荐专题</Link> 查看六大收录品牌。
        </p>
      </div>
    </div>
  );
}
