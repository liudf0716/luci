'use strict';

'require dom';
'require rpc';
'require ui';
'require uci';
'require form';
'require poll';
'require view';

const callGetServiceDetail = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_service_detail',
    params: [ 'service' ],
    expect: { result: {} }
});

const callSetServiceDetail = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_service_detail',
    params: [ 'service', 'enabled', 'server_addr', 'server_port', 'key', 'token', 'mode', 'gateway', 'disable_portal_auth', 'wired_passed', 'auth_server_mode', 'fec', 'sndwnd', 'rcvwnd', 'datashard', 'parityshard', 'xkcp_dns', 'xkcp_tcp', 'xkcp_udp', 'ifname', 'local_portal', 'long_conn_mode', 'long_conn_addr', 'long_conn_port', 'long_conn_path', 'mqtt_username', 'mqtt_password', 'device_id', 'gateway_id', 'gateway_channel', 'privileged_ops_secret', 'location_id', 'ap_device_id', 'ap_mac_address', 'ap_longitude', 'ap_latitude' ],
    expect: { result: {} }
});

const callGetWifiInfo = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_wifi_info',
    expect: { result: {} }
});

const callSetWifiConfig = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_wifi_config',
    params: [ 'band', 'ssid', 'key', 'enabled' ],
    expect: { result: {} }
});

const callGetWifiRoaming = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_wifi_roaming',
    expect: { result: {} }
});

const callSetWifiRoaming = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_wifi_roaming',
    params: [ 'band', 'mode', 'mobility_domain', 'ft_over_ds', 'ft_psk_generate_local', 'usteer_enabled' ],
    expect: { result: {} }
});

const callGetMeshStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_mesh_status',
    expect: { result: {} }
});

const callSetMeshConfig = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_mesh_config',
    params: [ 'enabled', 'role', 'mesh_id', 'key', 'channel', 'band' ],
    expect: { result: {} }
});

const callDiscoverMeshNodes = rpc.declare({
    object: 'luci.clawwrt',
    method: 'discover_mesh_nodes',
    expect: { result: {} }
});

const callPairMeshNode = rpc.declare({
    object: 'luci.clawwrt',
    method: 'pair_mesh_node',
    params: [ 'target_ip', 'node_name', 'target_lan_ip', 'password' ],
    expect: { result: {} }
});

const callUnpairMeshNode = rpc.declare({
    object: 'luci.clawwrt',
    method: 'unpair_mesh_node',
    params: [ 'id' ],
    expect: { result: {} }
});

const callGetNetworkTune = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_network_tune',
    expect: { result: {} }
});

const callApplyNetworkTune = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_network_tune',
    params: [ 'actions' ],
    expect: { result: {} }
});

const callDiagnoseWifiPerformance = rpc.declare({
    object: 'luci.clawwrt',
    method: 'diagnose_wifi_performance',
    expect: { result: {} }
});

const callApplyWifiTune = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_wifi_tune',
    params: [ 'actions' ],
    expect: { result: {} }
});


function decodeDeepseekBody(res) {
    if (!res || res.response == null) return '';
    if (res.encoding !== 'base64') return res.response;
    const bin = atob(res.response);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
}

function normalizeApiUrl(url) {
    if (!url) return 'https://api.deepseek.com/chat/completions';
    let u = url.trim().replace(/\/+$/, '');
    if (u.endsWith('/chat/completions')) return u;
    if (u.endsWith('/v1')) return u + '/chat/completions';
    return u + '/chat/completions';
}

const callGetQosStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_qos_status',
    expect: { result: {} }
});

const callSetQosLimit = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_qos_limit',
    params: [ 'target', 'dl_mbps', 'ul_mbps', 'weekdays', 'timestart', 'timestop' ],
    expect: { result: {} }
});

const callGetL7Top = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_l7_top',
    expect: { result: {} }
});

const callGetRouterSummary = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_router_summary',
    expect: { result: {} }
});

const callListClients = rpc.declare({
    object: 'luci.clawwrt',
    method: 'list_clients',
    expect: { result: {} }
});

const callGetServicesStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_services_status',
    expect: { result: {} }
});

const callRunDiagnostics = rpc.declare({
    object: 'luci.clawwrt',
    method: 'run_diagnostics',
    params: [ 'action', 'target' ],
    expect: { result: {} }
});

const callUciRead = rpc.declare({
    object: 'luci.clawwrt',
    method: 'uci_read',
    params: [ 'package' ],
    expect: { result: {} }
});

const callUciApply = rpc.declare({
    object: 'luci.clawwrt',
    method: 'uci_apply',
    params: [ 'package', 'section', 'option', 'value', 'reload_service' ],
    expect: { result: {} }
});

const callGetAiSettings = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_ai_settings',
    expect: { result: {} }
});

const callSaveAiSettings = rpc.declare({
    object: 'luci.clawwrt',
    method: 'save_ai_settings',
    params: [ 'api_key', 'model', 'api_url', 'temperature', 'user_mode' ],
    expect: { result: {} }
});

const callSetAiMode = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_ai_mode',
    params: [ 'user_mode' ],
    expect: { result: {} }
});

const callDeepseekProxy = rpc.declare({
    object: 'luci.clawwrt',
    method: 'call_deepseek',
    params: [ 'messages_json', 'tools_json' ],
    expect: { result: {} },
    nobatch: true
});

const callGetHwOffloadStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_hw_offload_status',
    expect: { result: {} }
});

const callSetHwOffload = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_hw_offload',
    params: [ 'enabled', 'mode' ],
    expect: { result: {} }
});

const callGetRouterSshKey = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_router_ssh_key',
    expect: { result: {} }
});

const callGetVpsServers = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_vps_servers',
    expect: { result: {} }
});

const callTestVpsSsh = rpc.declare({
    object: 'luci.clawwrt',
    method: 'test_vps_ssh',
    params: [ 'vps_ip', 'vps_port', 'vps_user' ],
    expect: { result: {} }
});

const callDeployVpsFrps = rpc.declare({
    object: 'luci.clawwrt',
    method: 'deploy_vps_frps',
    params: [ 'vps_ip', 'vps_port', 'vps_user', 'bind_port', 'token', 'remote_web_port' ],
    expect: { result: {} }
});

const callDeployVpsXkcptun = rpc.declare({
    object: 'luci.clawwrt',
    method: 'deploy_vps_xkcptun',
    params: [ 'vps_ip', 'vps_port', 'vps_user', 'listen_port', 'key', 'mode', 'fec' ],
    expect: { result: {} }
});

const callGetVpsDeployStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_vps_deploy_status',
    params: [ 'job_id' ],
    expect: { result: {} }
});

const callUninstallVpsService = rpc.declare({
    object: 'luci.clawwrt',
    method: 'uninstall_vps_service',
    params: [ 'id', 'name', 'host', 'port', 'user', 'service' ],
    expect: { result: {} }
});

const callGetVpsServiceConfig = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_vps_service_config',
    params: [ 'id', 'name', 'host', 'port', 'user', 'service', 'vps_target' ],
    expect: { result: {} }
});

const callRegisterAwasDevice = rpc.declare({
    object: 'luci.clawwrt',
    method: 'register_awas_device',
    params: [ 'vps_target', 'device_id', 'gateway_id', 'channel', 'gw_address_v4', 'gw_interface', 'once_auth' ],
    expect: { result: {} }
});

const callUpdateVpsServiceConfig = rpc.declare({
    object: 'luci.clawwrt',
    method: 'update_vps_service_config',
    params: [ 'id', 'name', 'host', 'port', 'user', 'service', 'bind_port', 'token', 'vhost_http_port', 'vhost_https_port', 'allow_ports', 'listen_port', 'key', 'mode', 'fec', 'raw_config' ],
    expect: { result: {} }
});

const callGetSecurityCheck = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_security_check',
    expect: { result: {} }
});

const callGetWanAccess = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_wan_access',
    expect: { result: {} }
});

const callSetWanAccess = rpc.declare({
    object: 'luci.clawwrt',
    method: 'set_wan_access',
    params: [ 'ssh', 'http', 'https' ],
    expect: { result: {} }
});

const callApplySecurityHardening = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_security_hardening',
    expect: { result: {} }
});

const callGetInterfaceTraffic = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_interface_traffic',
    params: [ 'interface' ],
    expect: { '': {} }
});

const callGetNetworkOverview = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_network_overview',
    expect: { result: {} }
});

const callApplyVlanConfig = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_vlan_config',
    params: [ 'action', 'vlan_id', 'name', 'ports', 'ipaddr', 'netmask', 'enable_dhcp', 'zone' ],
    expect: { result: {} }
});

const callApplyDhcpStatic = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_dhcp_static',
    params: [ 'action', 'name', 'mac', 'ip' ],
    expect: { result: {} }
});

const callApplyPortForward = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_port_forward',
    params: [ 'action', 'name', 'proto', 'src_dport', 'dest_ip', 'dest_port' ],
    expect: { result: {} }
});

const callListApkPackages = rpc.declare({
    object: 'luci.clawwrt',
    method: 'list_apk_packages',
    params: [ 'query', 'installed_only' ],
    expect: { result: {} }
});

const callApplyApkPackage = rpc.declare({
    object: 'luci.clawwrt',
    method: 'apply_apk_package',
    params: [ 'action', 'package' ],
    expect: { result: {} }
});

const callGetPenetrationStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_penetration_status',
    expect: { result: {} }
});

const callGetAccelerationStatus = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_acceleration_status',
    expect: { result: {} }
});

const callFixAccelerationPipeline = rpc.declare({
    object: 'luci.clawwrt',
    method: 'fix_acceleration_pipeline',
    expect: { result: {} }
});

const callSwitchAccelerationPort = rpc.declare({
    object: 'luci.clawwrt',
    method: 'switch_acceleration_port',
    params: [ 'new_port' ],
    expect: { result: {} }
});

const callManageXdnsDomain = rpc.declare({
    object: 'luci.clawwrt',
    method: 'manage_xdns_domain',
    params: [ 'action', 'domain', 'ip', 'ttl' ],
    expect: { result: {} }
});

const callManagePortalAccess = rpc.declare({
    object: 'luci.clawwrt',
    method: 'manage_portal_access',
    params: [ 'action', 'mac', 'domain', 'target', 'feature', 'value' ],
    expect: { result: {} }
});

const callManagePortalWhitelist = rpc.declare({
    object: 'luci.clawwrt',
    method: 'manage_portal_whitelist',
    params: [ 'action', 'mac' ],
    expect: { result: {} }
});

const callManagePenetrationProxy = rpc.declare({
    object: 'luci.clawwrt',
    method: 'manage_penetration_proxy',
    params: [ 'action', 'rule_name', 'proxy_type', 'local_ip', 'local_port', 'remote_port', 'subdomain', 'custom_domains', 'use_encryption', 'use_compression' ],
    expect: { result: {} }
});

const callManageXkcptunTunnel = rpc.declare({
    object: 'luci.clawwrt',
    method: 'manage_xkcptun_tunnel',
    params: [ 'action', 'tunnel_name', 'proto', 'proxy_type', 'local_port', 'local_interface', 'target_addr', 'target_port', 'enabled' ],
    expect: { result: {} }
});

const callGetTemperature = rpc.declare({
    object: 'luci.clawwrt',
    method: 'get_temperature',
    expect: { result: {} }
});

const routerTools = [
    {
        type: 'function',
        function: {
            name: 'get_temperature',
            description: '获取路由器当前各芯片与模块的实时温度遥测数据：包括 CPU 核心温度、2.4G Wi-Fi 射频芯片温度与 5G Wi-Fi 射频芯片温度，并评估发热健康状态（正常、偏温、过热警报）与散热建议。界面将渲染芯片温度健康仪表卡片',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_security_check',
            description: '执行路由器全方位安全体检：深入检测 WAN 口管理面端口暴露（SSH 22、HTTP 80、HTTPS 443 放行状态）、SSH 认证策略（密码登录/密钥）、Web 传输安全（强制 HTTPS 跳转）、无线 Wi-Fi 弱口令与加密算法、Root 超级用户状态、DNS 防重绑定与系统沙箱隔离等核心安全维度，并在界面中生成包含综合安全评分与 WAN 远程端口开关的交互式体检诊断卡片',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_network_overview',
            description: '获取路由器有线网络、三层接口、DSA VLAN (bridge-vlan)、DHCP 租约与静态 IP 绑定、防火墙端口转发规则及 IPv4 路由表的完整状态概览。并在界面渲染网络全景概览卡片',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_vlan_config',
            description: '在 OpenWrt DSA 网桥 (br-lan) 上创建或删除 VLAN（含端口 Tagged/Untagged 绑定、独立子网接口、DHCP 地址池及防火墙隔离策略）。会在界面渲染确认卡片等待用户授权',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['create', 'delete'], description: 'create 创建/更新 VLAN，delete 删除 VLAN' },
                    vlan_id: { type: 'string', description: 'VLAN ID（2~4094，如 10、20）' },
                    name: { type: 'string', description: '可选，逻辑接口名（默认 vlan<vlan_id>）' },
                    ports: { type: 'string', description: '交换机端口列表，如 lan3:u 或 lan2:t,lan3:u' },
                    ipaddr: { type: 'string', description: '可选，VLAN 网关 IP，如 192.168.10.1' },
                    netmask: { type: 'string', description: '可选，子网掩码，默认 255.255.255.0' },
                    enable_dhcp: { type: 'string', enum: ['1', '0'], description: '是否开启 DHCP，默认 1' },
                    zone: { type: 'string', enum: ['lan', 'isolated'], description: 'lan（互通）或 isolated（仅上网、与主网隔离）' },
                    explanation: { type: 'string', description: '配置说明' }
                },
                required: ['action', 'vlan_id', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_dhcp_static',
            description: '添加或删除 DHCP 静态 IP 地址绑定（MAC 与固定内网 IP 映射）。会在界面渲染确认卡片等待用户授权',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['add', 'delete'], description: 'add 添加/更新绑定，delete 删除绑定' },
                    name: { type: 'string', description: '设备名称（如 nas）' },
                    mac: { type: 'string', description: '设备 MAC 地址' },
                    ip: { type: 'string', description: '固定内网 IPv4 地址' },
                    explanation: { type: 'string', description: '操作说明' }
                },
                required: ['action', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_port_forward',
            description: '添加或删除防火墙端口转发规则（WAN 端口 DNAT 映射到内网主机端口）。会在界面渲染确认卡片等待用户授权',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['add', 'delete'], description: 'add 新增转发，delete 删除转发' },
                    name: { type: 'string', description: '规则名称' },
                    proto: { type: 'string', enum: ['tcp', 'udp', 'tcp udp'], description: '协议类型，默认 tcp udp' },
                    src_dport: { type: 'string', description: '外部 WAN 端口' },
                    dest_ip: { type: 'string', description: '内部目标主机 IP' },
                    dest_port: { type: 'string', description: '内部目标端口' },
                    explanation: { type: 'string', description: '操作说明' }
                },
                required: ['action', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'list_apk_packages',
            description: '使用 OpenWrt apk 包管理器查询社区支持的所有 LuCI 应用插件或指定软件包（含每个应用的功能简介、版本与安装状态），并检查路由器剩余存储空间 (MB)',
            parameters: {
                type: 'object',
                properties: {
                    query: { type: 'string', description: '可选搜索关键字，如 ttyd、htop；留空且 installed_only=0 时列出社区所有支持的应用及简介' },
                    installed_only: { type: 'string', enum: ['1', '0'], description: '1 仅查已安装，0 列出社区所有支持的应用/仓库搜索结果（默认 0）' }
                }
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_apk_action',
            description: '通过 OpenWrt apk 包管理器安装、卸载、升级插件/软件包或更新软件源索引 (apk update/add/del/upgrade)。会在界面生成确认卡片等待用户授权执行',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['install', 'remove', 'upgrade', 'update'], description: 'install 安装，remove 卸载，upgrade 升级，update 更新索引' },
                    package: { type: 'string', description: '软件包名，如 luci-app-ttyd' },
                    explanation: { type: 'string', description: '向用户通俗说明该插件的作用及影响' }
                },
                required: ['action', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_interface_traffic',
            description: '获取路由器所有网络接口（广域网 WAN、局域网 LAN 网桥、2.4G/5G Wi-Fi、Mesh 网状网络、WireGuard VPN、交换机物理网口）的实时上下行流速（KB/s、MB/s）与累计上下行流量统计（Bytes、MB、GB）、数据包计数与丢包错包统计，并计算全网总流速。界面将渲染高可视化的接口流速与流量监控卡片',
            parameters: {
                type: 'object',
                properties: {
                    interface: {
                        type: 'string',
                        description: '可选指定接口名称（如 eth1、br-lan、phy0-ap0、phy1-ap0、wg0、lan2 等），留空则获取所有接口'
                    }
                }
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_wan_access',
            description: '查询或提议修改 WAN 侧远程管理端口（SSH 22、HTTP 80、HTTPS 443）的放行开关：action="get" 为只读查询当前状态；action="set" 会在界面生成交互式确认卡片，必须经用户显式点击确认授权后才会修改防火墙规则',
            parameters: {
                type: 'object',
                properties: {
                    action: {
                        type: 'string',
                        description: '操作动作："get" 查询当前端口状态，"set" 切换配置开关（默认 get）',
                        enum: ['get', 'set']
                    },
                    ssh: {
                        type: 'string',
                        description: '是否放行 WAN 口 SSH (22 端口)："1" 为开启放行，"0" 为关闭防护',
                        enum: ['1', '0']
                    },
                    http: {
                        type: 'string',
                        description: '是否放行 WAN 口 HTTP (80 端口)："1" 为开启放行，"0" 为关闭防护',
                        enum: ['1', '0']
                    },
                    https: {
                        type: 'string',
                        description: '是否放行 WAN 口 HTTPS (443 端口)："1" 为开启放行，"0" 为关闭防护',
                        enum: ['1', '0']
                    }
                }
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_penetration_status',
            description: '深度检测内网穿透（xfrpc）的真实运行状况与连通性：不仅检测客户端进程是否存活，还会通过底层网络套接字检测是否真正与远端 frps 服务端建立了 ESTABLISHED 状态的连接、套接字状态（如 SYN_SENT 握手超时、断开等）、内核实时日志报错、当前生效的穿透映射规则及对应的公网访问链接',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_acceleration_status',
            description: '深度检测智能分流 (xDNS - eBPF) 与网络加速 (xkcptun) 的全链路运行状况、健康度与问题排查：检查 br-lan TC Ingress (pref 5) 与 Egress (pref 10) eBPF 过滤器双向挂载、已生效分流域名规则数、静态重定向 IP 数、内核动态劫持 IP 数、已加速流量 (Bytes) 与数据包数、活跃会话数、xkcptun 客户端进程、本地 TCP 12345/DNS 5353 监听、VPS 隧道连通性与活跃连接、当前加速端口是否处于 VPS 防火墙重定向跳跃池内 (is_hopped_port, hop_range)、实时日志异常等，并在界面中生成全链路诊断卡片。【调用时机约束】：仅当用户明确要求“检测/检查/诊断/体检网络加速或智能分流状态、排查加速异常”时才调用本工具！用户仅要求配置参数、添加分流域名或询问一般问题时，严禁主动调用本工具',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'fix_acceleration_pipeline',
            description: '一键自愈并重建智能分流与网络加速链路：平滑清理陈旧 BPF Map，重新挂载 TC Ingress/Egress 过滤器，并重启 xkcptun 加速客户端恢复透明重定向，解决 BPF Map 句柄错配、会话丢失或过滤器脱钩等问题',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'switch_acceleration_port',
            description: '执行网络加速 UDP 端口跳跃优化（Port Hopping）：瞬时将路由器端连接 VPS 的目标端口平滑切换为一个新端口（可指定端口，或留空/输入 "random" 在自动精细规划的 50 个无冲突端口跳跃池中随机跳跃），利用 VPS 端的范围端口重定向直接恢复链路通畅，已自动规避 VPS 现有监听服务，服务端无需重启。【重要约束】：此工具会实际写入配置修改远程端口并重启客户端，严禁在常规排查、链路诊断或用户仅询问问题时擅自调用！仅当用户明确下达“执行端口跳跃”、“换个端口”、“切换加速端口”等明确指令时方可调用',
            parameters: {
                type: 'object',
                properties: {
                    new_port: { type: 'string', description: '目标 UDP 端口号（例如 29068，或输入 random 进行随机跳跃）' }
                }
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_router_summary',
            description: '获取当前路由器的系统负载、内存剩余、WAN/LAN IP、硬件型号、内核版本等基础信息',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'list_clients',
            description: '列出当前连接到路由器的所有终端设备列表（包括主机名、IP地址、MAC地址）',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_services_status',
            description: '检查路由器的核心服务运行状态，包括：wifidogx (门户认证与云端连接), xkcptun (网络加速与活跃连接数), xfrpc (内网穿透与连通性), xdns (智能分流与eBPF挂载), firewall (防火墙)',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'run_diagnostics',
            description: '在路由器本地执行网络诊断，如 ping 测试外网延迟与丢包率，或 nslookup 域名解析测试',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['ping', 'nslookup', 'route'], description: '诊断动作类型' },
                    target: { type: 'string', description: '测试目标，如 223.5.5.5 或 github.com' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'uci_read',
            description: '读取指定的路由器 UCI 配置文件内容（如 xkcptun, xfrpc, xdns, network, firewall）',
            parameters: {
                type: 'object',
                properties: {
                    package: { type: 'string', description: '配置包名称，如 xkcptun, xfrpc, xdns, network, firewall' }
                },
                required: ['package']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_uci_change',
            description: '向用户提议修改某项配置，前端将渲染可视化对比卡片让用户点击确认授权，不会私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    package: { type: 'string', description: '配置包名，如 xkcptun, xfrpc, xdns, network, firewall' },
                    section: { type: 'string', description: '节区名，如 common 或 main' },
                    option: { type: 'string', description: '选项名，如 enabled, server_addr, local_port' },
                    value: { type: 'string', description: '要修改的新值' },
                    reload_service: { type: 'string', description: '修改后需要重载的服务名称，如 xkcptun, xfrpc, xdns, firewall' },
                    explanation: { type: 'string', description: '本次修改的目的与预期效果说明' }
                },
                required: ['package', 'section', 'option', 'value', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_service_detail',
            description: '获取路由器具体核心服务的详细配置与深层运行遥测指标：服务包括 wifidogx (门户认证与在线用户), xfrpc (内网穿透与连通性), xkcptun (网络加速：包含加速节点往返延迟 ping_ms、FEC 抗丢包模式、窗口大小、双向累计吞吐 bytes_in/bytes_out 与瞬时流速 rx_rate_bps/tx_rate_bps、历史总连接数 total_connections 与活跃连接数 active_connections、各隧道列表及其端口/转发目标/连接吞吐、以及活跃加速连接会话抽样 sample_connections[含客户端IP:Port、目标服务器、时延RTT、收发流量与时长]), xdns (智能分流：包含内核 TC-eBPF 双向挂载状态、静态重定向 IP 集合与数量、DNS 拦截/代理/放行/学习/失败统计、已学习劫持 IP 表及其归属网站/连接数/报文数/流量字节、当前活跃透明代理 TCP 会话列表及其归属网站/双向已传输字节/4秒滑动窗口实时流速 Ratebps、加速域名表及内核激活状态), ipsec (StrongSwan VPN)',
            parameters: {
                type: 'object',
                properties: {
                    service: { type: 'string', enum: ['wifidogx', 'xfrpc', 'xkcptun', 'xdns', 'ipsec'], description: '服务名称' }
                },
                required: ['service']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_service_config',
            description: '向用户提议修改路由器本地服务的运行参数或开关（如 xkcptun 的 server_addr、server_port、key、mode、fec 等，或 xdns 的开关），前端将渲染可视化配置授权卡片让用户点击确认，不会私自直接修改。当用户表示服务器端已配置好、只需配置路由器端时，应使用本工具或 manage_xkcptun_tunnel，而不是 propose_vps_xkcptun',
            parameters: {
                type: 'object',
                properties: {
                    service: { type: 'string', enum: ['wifidogx', 'xfrpc', 'xkcptun', 'xdns', 'ipsec'], description: '服务名称' },
                    enabled: { type: 'string', enum: ['0', '1'], description: '是否启用服务 (1启用, 0停用)' },
                    server_addr: { type: 'string', description: '服务器地址 (用于 xfrpc / xkcptun / wifidogx 云端认证服务器域名或 IP)' },
                    server_port: { type: 'string', description: '服务器端口 (用于 xfrpc / xkcptun / wifidogx 云端认证端口如 80、443、8001)' },
                    key: { type: 'string', description: '加速密钥或 IPsec 预共享密钥' },
                    token: { type: 'string', description: '认证 Token (用于 xfrpc)' },
                    mode: { type: 'string', description: '加速模式 (用于 xkcptun, 如 fast3, fast2, normal)' },
                    fec: { type: 'string', enum: ['0', '1'], description: '是否开启前向纠错 FEC 抗丢包 (用于 xkcptun)' },
                    sndwnd: { type: 'string', description: '发送窗口大小 (用于 xkcptun, 如 1024, 2048, 4096)' },
                    rcvwnd: { type: 'string', description: '接收窗口大小 (用于 xkcptun, 如 1024, 2048, 4096)' },
                    datashard: { type: 'string', description: 'FEC 数据分片数 (用于 xkcptun, 如 10)' },
                    parityshard: { type: 'string', description: 'FEC 校验分片数 (用于 xkcptun, 如 3)' },
                    xkcp_dns: { type: 'string', description: 'DNS 加速重定向端点 (用于 xdns, 如 192.168.8.1:5353)' },
                    xkcp_tcp: { type: 'string', description: 'TCP 加速重定向透明代理端点 (用于 xdns, 如 192.168.8.1:12345)' },
                    xkcp_udp: { type: 'string', description: 'UDP 加速重定向透明代理端点 (用于 xdns, 默认与 xkcp_tcp 共用 192.168.8.1:12345，配合 xkcptun 的 proto=both redir 统一隧道实现游戏/语音/QUIC UDP 透明分流)' },
                    gateway: { type: 'string', description: '对端网关 IP/域名 (用于 ipsec)' },
                    disable_portal_auth: { type: 'string', enum: ['0', '1'], description: '是否免认证直通 (用于 wifidogx)' },
                    wired_passed: { type: 'string', enum: ['0', '1'], description: '有线设备是否免认证 (用于 wifidogx)' },
                    auth_server_mode: { type: 'string', enum: ['cloud', 'local'], description: '认证模式 (用于 wifidogx: cloud 云端认证, local 本地认证)' },
                    local_portal: { type: 'string', description: '本地认证后跳转网站 URL (用于 wifidogx local 模式, 如 https://www.baidu.com)' },
                    long_conn_mode: { type: 'string', enum: ['ws', 'wss', 'mqtt', 'mqtts'], description: '云端认证长连接方式 (用于 wifidogx cloud 模式: ws, wss, mqtt, mqtts)' },
                    long_conn_addr: { type: 'string', description: '长连接服务器地址 (可选，省略时默认复用 server_addr)' },
                    long_conn_port: { type: 'string', description: '长连接端口 (可选，ws 默认复用 server_port/8001, wss 默认 443, mqtt 默认 1883, mqtts 默认 8883)' },
                    long_conn_path: { type: 'string', description: 'WebSocket 路径 (可选，默认 /ws/wifidogx)' },
                    mqtt_username: { type: 'string', description: 'MQTT 用户名 (可选，mqtt/mqtts 模式使用)' },
                    mqtt_password: { type: 'string', description: 'MQTT 密码 (可选，mqtt/mqtts 模式使用)' },
                    device_id: { type: 'string', description: '全局设备 ID (可选，用于 wifidogx.common.device_id，默认以 AW 开头如 AW5CC7D742A336，不同于网关接口 MAC 的 gateway_id)' },
                    gateway_id: { type: 'string', description: '网关 ID (可选，用于 wifidogx gateway 段，省略时由脚本自动取网关接口 MAC)' },
                    gateway_channel: { type: 'string', description: '网关渠道标识 (可选，用于 wifidogx，默认 apfree；gateway 参数可指定网关接口默认 br-lan)' },
                    privileged_ops_secret: { type: 'string', description: '特权管控密钥 (可选，用于 wifidogx 云端远程 OTA/重启/系统变更鉴权 PrivilegedOpsSecret)' },
                    location_id: { type: 'string', description: '认证位置场所 ID (可选，用于 wifidogx 位置设置)' },
                    ap_device_id: { type: 'string', description: 'AP 设备 ID (可选，用于 wifidogx 位置设置)' },
                    ap_mac_address: { type: 'string', description: 'AP MAC 地址 (可选，用于 wifidogx 位置设置)' },
                    ap_longitude: { type: 'string', description: 'AP 经度 (可选，用于 wifidogx 位置设置)' },
                    ap_latitude: { type: 'string', description: 'AP 纬度 (可选，用于 wifidogx 位置设置)' },
                    explanation: { type: 'string', description: '修改原因与影响说明' }
                },
                required: ['service', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_xdns_domain',
            description: '管理内核 eBPF 智能分流（xdns）：查看所有加速域名及内核激活状态（action: "list"）；新增分流加速域名（action: "add"）；删除分流加速域名（action: "remove"）；添加静态重定向 IPv4 或 CIDR 网段（action: "add_ip"，支持如 172.65.188.106 或 172.64.0.0/13 与可选 TTL，写入静态文件永久直通分流）；移除静态重定向 IPv4（action: "remove_ip"）；清空内核动态分流 IP 缓存（action: "clear_ips"）；从持久化文件全量重载规则至内核并重置缓存（action: "reload"）；查看当前内核动态劫持加速 IP 表及静态 IP、所属网站名 (website)、过期时间/永久静态标识、连接数、报文数与流量统计（action: "list_ips"）；查看当前活跃透明代理 TCP 会话、访问网站名 (website)、双向已传输字节数 (bytes) 与 4 秒滑动窗口实时流速 (rate_bps)（action: "list_sessions"）；探测局域网终端当前未走加速的直出 UDP 流量并重点标出 [UNREPLIED]（有去无回）裸 IP 及对应 /16 网段（action: "probe_udp"，用于排查 X Space 语音说话听不见、WebRTC/游戏 UDP 漏网问题）；获取实时 DNS 代理/拦截/放行/学习及 TCP/UDP 分流统计数据（action: "stats"）。注意：查询类操作（list/list_ips/list_sessions/stats/probe_udp）直接执行返回，配置变更类操作（add/remove/add_ip/remove_ip/clear_ips/reload）将渲染可视化卡片供用户授权确认。',
            parameters: {
                type: 'object',
                properties: {
                    action: { 
                        type: 'string', 
                        enum: ['list', 'add', 'remove', 'add_ip', 'remove_ip', 'clear_ips', 'reload', 'list_ips', 'list_sessions', 'stats', 'probe_udp'], 
                        description: '操作类型：list(查看所有加速域名及内核状态), add(添加域名), remove(删除域名), add_ip(添加静态重定向IP或CIDR网段), remove_ip(移除静态重定向IP), clear_ips(清空动态分流IP缓存), reload(重载分流规则并清缓存), list_ips(查看动态劫持IP列表及连接数/报文数/流量统计), list_sessions(查看活跃透明代理TCP会话、流量与流速), stats(拦截统计), probe_udp(探测局域网直出UDP及有去无回UNREPLIED裸IP)' 
                    },
                    domain: { type: 'string', description: '要添加或删除的域名，如 claude.ai 或 gemini.google.com（add 或 remove 时必填）' },
                    ip: { type: 'string', description: '要添加或移除的静态重定向 IPv4 地址或 CIDR 网段，例如 172.65.188.106 或 172.64.0.0/13（action 为 add_ip 或 remove_ip 时必填）' },
                    ttl: { type: 'integer', description: '重定向有效期秒数，0 或不传表示永久有效（仅在 add_ip 时有效）' },
                    explanation: { type: 'string', description: '操作原因与影响说明（对查询操作可选）' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_xkcptun_tunnel',
            description: '管理网络加速（xkcptun）的具体传输隧道：支持列出所有加速隧道、运行协议与实时活跃连接数（action: "list"）；新增或修改加速隧道（action: "add"，可配置透明代理 redir、端口转发 forward、SOCKS5 等代理类型，指定本地端口 local_port 与目标地址 target_addr:target_port）；启用隧道（action: "enable"）；临时停用/禁用隧道（action: "disable"）；删除加速隧道（action: "remove"）。注意：添加、修改、启停或删除操作属于配置变更，前端将渲染可视化卡片供用户授权确认。',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['list', 'add', 'remove', 'enable', 'disable'], description: '操作类型：list(查看所有隧道), add(新增/修改隧道), remove(删除隧道), enable(启用隧道), disable(禁用隧道)' },
                    tunnel_name: { type: 'string', description: '隧道名称（如 redir_tunnel, dns_tunnel, ssh_tunnel, game_tunnel）' },
                    proto: { type: 'string', enum: ['tcp', 'udp', 'both'], description: '传输协议：tcp、udp 或 both (TCP+UDP 同端口统一透明代理，推荐用于 redir 隧道)' },
                    proxy_type: { type: 'string', enum: ['redir', 'forward', 'socks5'], description: '代理类型：redir(透明代理重定向), forward(端口转发), socks5(SOCKS5服务)' },
                    local_port: { type: 'string', description: '本地监听端口，如 12345, 5353, 8022' },
                    local_interface: { type: 'string', description: '本地监听网卡接口，默认为 any 或 br-lan' },
                    target_addr: { type: 'string', description: '转发目标 IP/域名（forward 代理模式必填，如 8.8.8.8 或 127.0.0.1）' },
                    target_port: { type: 'string', description: '转发目标端口（forward 代理模式必填，如 53 或 27334）' },
                    explanation: { type: 'string', description: '操作的原因与影响说明' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_portal_access',
            description: '管理门户认证（wifidogx / apfree-wifidog）的核心功能：查看在线认证用户列表与黑白名单（action: "list"）；添加免认证白名单 MAC（action: "add_whitelist"）；移除免认证白名单 MAC（action: "del_whitelist"）；将终端 MAC 加入黑名单拉黑并立即强制阻断（action: "add_blacklist"）；将终端移除黑名单（action: "del_blacklist"）；将指定终端强制踢下线并清除认证状态（action: "kick_client"，参数 target 为 MAC 或 IP）；添加免认证放行域名或通配符域名（action: "add_domain"，如 *.apple.com 或 qq.com）；删除免认证放行域名（action: "del_domain"）。注意：除了 list 以外的操作均需渲染交互卡片供用户点击确认授权。',
            parameters: {
                type: 'object',
                properties: {
                    action: { 
                        type: 'string', 
                        enum: ['list', 'add_whitelist', 'del_whitelist', 'add_blacklist', 'del_blacklist', 'kick_client', 'add_domain', 'del_domain'], 
                        description: '操作类型：list(查看在线用户及黑白名单/域名), add_whitelist(添加免认证白名单), del_whitelist(移除白名单), add_blacklist(拉黑终端并阻断), del_blacklist(解除拉黑), kick_client(踢下线重认证), add_domain(放行免认证域名/通配符域名), del_domain(移除放行域名)' 
                    },
                    mac: { type: 'string', description: '终端设备的 MAC 地址（用于白名单或黑名单操作，如 aa:bb:cc:dd:ee:ff）' },
                    target: { type: 'string', description: '操作目标终端的 MAC 或 IP 地址（用于 kick_client 强制踢下线）' },
                    domain: { type: 'string', description: '放行免认证域名或通配符域名（如 www.apple.com 或 *.apple.com）' },
                    explanation: { type: 'string', description: '向用户通俗解释本次调整的目的与影响' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_portal_whitelist',
            description: '管理门户认证（wifidogx）的免认证终端 MAC 白名单。白名单内的手机或电脑无需进行网页登录即可直接上网。支持列出所有白名单 MAC（action: "list"）；或者添加终端 MAC（action: "add"）或删除终端 MAC（action: "remove"）。注意：添加或删除操作属于配置变更，前端将渲染可视化卡片供用户点击确认授权。',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['list', 'add', 'remove'], description: '操作类型：list(查看白名单), add(添加白名单), remove(删除白名单)' },
                    mac: { type: 'string', description: '终端的 MAC 地址，格式形如 aa:bb:cc:dd:ee:ff（add 或 remove 时必填）' },
                    explanation: { type: 'string', description: '添加或删除的原因说明（对 list 可选）' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'manage_penetration_proxy',
            description: '管理内网穿透（xfrpc）服务及其具体端口映射规则：支持停止/停用整个内网穿透服务（action: "stop_service"）；启动/开启内网穿透服务（action: "start_service"）；列出所有映射规则与运行状态（action: "list"）；新增或修改映射规则（action: "add"，可将局域网内任意 IP:端口通过 TCP/UDP/HTTP/HTTPS/SOCKS5 映射到公网远程端口、自定义域名 custom_domains 或远程子域名 subdomain）；临时停用/禁用规则（action: "disable"）；重新启用规则（action: "enable"）；删除映射规则（action: "remove"）。注意：变更操作前端将渲染可视化卡片供用户确认。',
            parameters: {
                type: 'object',
                properties: {
                    action: { type: 'string', enum: ['stop_service', 'start_service', 'list', 'add', 'remove', 'enable', 'disable'], description: '操作类型：stop_service(停止/禁用内网穿透总服务), start_service(启动/开启内网穿透总服务), list(查看所有规则与状态), add(新增/修改规则), remove(删除规则), enable(启用规则), disable(禁用规则)' },
                    rule_name: { type: 'string', description: '规则名称（停用或启动整个服务时可留空或填 common/all；操作具体规则时填写规则英文名称如 aw_ssh, nas_web）' },
                    proxy_type: { type: 'string', enum: ['tcp', 'udp', 'http', 'https', 'socks5'], description: '协议类型，默认为 tcp' },
                    local_ip: { type: 'string', description: '局域网目标设备 IP，默认 127.0.0.1' },
                    local_port: { type: 'string', description: '本地服务端口，如 22, 80, 8080, 53（socks5 代理可不填）' },
                    remote_port: { type: 'string', description: '公网远程端口（TCP/UDP/SOCKS5 映射必填，如 18022）' },
                    subdomain: { type: 'string', description: '远程子域名（HTTP/HTTPS 映射可选，如 router）' },
                    custom_domains: { type: 'string', description: '自定义域名（HTTP/HTTPS 映射可选，如 nas.example.com，多个用空格分隔）' },
                    use_encryption: { type: 'boolean', description: '是否对传输流量启用加密' },
                    use_compression: { type: 'boolean', description: '是否对传输流量启用压缩' },
                    explanation: { type: 'string', description: '操作的原因与影响说明' }
                },
                required: ['action']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_wifi_info',
            description: '获取当前路由器的无线 WiFi 状态、频段 (2.4G/5G)、SSID 名称和密码',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_wifi_config',
            description: '向用户提议修改 WiFi 无线网络配置（名称或密码），前端将渲染授权卡片供用户确认，不会私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    band: { type: 'string', enum: ['all', '2g', '5g'], description: '要修改的频段，默认为 all (双频同步修改)' },
                    ssid: { type: 'string', description: '新 WiFi 名称 (SSID)' },
                    key: { type: 'string', description: '新 WiFi 密码 (至少8位)' },
                    explanation: { type: 'string', description: '修改原因说明' }
                },
                required: ['explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_wifi_roaming',
            description: '获取路由器 Wi-Fi 802.11k/v/r 无缝漫游配置与协议运行状态：包括 hostapd 满血漫游支持度、usteer 智能调度大脑运行状态、各频段 (2.4G/5G) 漫游参数 (802.11k RRM 邻居/信标报告、802.11v BSS Transition 弱信号转移、802.11r FT 快速漫游与 Mobility Domain 移动域 ID)',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_wifi_roaming',
            description: '向用户提议开启、关闭或调整 Wi-Fi 802.11k/v/r 无缝漫游配置（如开启满血 802.11k/v/r 15ms 瞬移漫游、仅开启 802.11k/v 基础漫游以兼容老旧 IoT 智能家居设备、修改 Mobility Domain 移动域 ID、或联动开关 usteer 弱信号调度守护），前端将渲染直观的可视化授权卡片供用户确认，不会私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    band: { type: 'string', enum: ['all', '2.4G', '5G'], description: '生效频段：all (双频推荐), 2.4G, 或 5G' },
                    mode: { type: 'string', enum: ['full_kvr', 'kv_only', 'disable'], description: '漫游模式：full_kvr (满血 k/v/r，15ms 瞬移破门), kv_only (仅 k/v 兼顾老旧 IoT), disable (关闭漫游)' },
                    mobility_domain: { type: 'string', description: '802.11r 移动域 ID (4位十六进制字符，如 e1a0，组网内所有 AP 必须保持完全相同)' },
                    usteer_enabled: { type: 'string', enum: ['1', '0'], description: '是否同时启用 usteer 弱信号剔除与频段引导智能调度守护 (1: 启用, 0: 停用)' },
                    explanation: { type: 'string', description: '向用户通俗解释开启或调整漫游的原因及体验收益（如解决移动时断网、微信语音卡顿、游戏团战丢包等）' }
                },
                required: ['mode']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'diagnose_wifi_performance',
            description: '深度诊断 2.4G 与 5G 的无线信号、射频规约与信道瓶颈：排查是否掉入 Country 00 功率锁死黑洞（导致仅剩 14dBm/25mW 功率无法穿墙）、是否误入 52~64 DFS 气象雷达信道（开机罚站 60 秒搜不到信号）、5G 频宽是否被限制在 20MHz、2.4G 是否误开 40MHz 造成严重互调干扰、周边信道拥挤度以及 WMM 状态。只读不改。',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_wifi_optimize',
            description: '向用户展示 2.4G/5G 满血无线信号优化确认卡片。必须先调用 diagnose_wifi_performance 获取真实体检数据。卡片将列出可优化的关键项（如解除 Country 00 功率锁死、5G 切换大功率免雷达信道、5G 频宽拉满 80MHz、2.4G 锁定 20MHz、开启 WMM 与防踢线），由用户在界面中自主勾选并授权应用。用户确认前严禁宣称已优化。',
            parameters: {
                type: 'object',
                properties: {
                    summary: { type: 'string', description: '向用户通俗解释当前 Wi-Fi 存在的核心瓶颈与痛点（如功率被削弱、雷达罚站、频宽受限等）以及优化收益' }
                },
                required: ['summary']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_mesh_status',
            description: '查询当前路由器的 802.11s 无线 Mesh 骨干网运行状态：包括当前集群角色（Master 主路由 / Satellite 子节点）、802.11s Mesh ID、5G 回传信道、HWMP 动态自愈跃点路由表 (mpath) 及已纳管的所有子路由在线状态',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_mesh_config',
            description: '向用户提议开启、关闭或调整本地 802.11s Mesh 骨干回传网络（包括选择回传频段：5G 极速回传或 2.4G 强力穿墙、指定信道、设置 Mesh ID、配置 WPA3-SAE 预共享密钥、指定主从角色），前端将渲染直观的参数对比确认卡片供用户授权，不可私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    enabled: { type: 'string', enum: ['1', '0'], description: '是否启用 802.11s Mesh 骨干网 (1: 开启, 0: 关闭)' },
                    role: { type: 'string', enum: ['master', 'satellite'], description: '节点角色：master (主路由网关) 或 satellite (分身扩展节点)' },
                    band: { type: 'string', enum: ['5G', '2.4G'], description: '骨干回传频段：5G (推荐 · 跑满高速千兆带宽，适合隔1堵墙内), 2.4G (强力穿墙模式 · 适合隔2~3堵厚承重墙远距离)' },
                    mesh_id: { type: 'string', description: 'Mesh 网络标识符 (如 chawrt_mesh_5g 或 chawrt_mesh_2g)' },
                    channel: { type: 'string', description: '骨干回传信道 (5G 推荐 44、36、149；2.4G 推荐 6、1、11)' },
                    explanation: { type: 'string', description: '向用户客观陈述选择该回传频段和参数的原因、依据与性能/穿墙权衡建议' }
                },
                required: ['enabled']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'discover_mesh_nodes',
            description: '在局域网中自动嗅探扫描待配对的 ChaWrt 路由器硬件节点（检查已接入 LAN 网段但尚未配对的设备、开放 SSH 端口或匹配主机名的节点，返回候选 IP 与 MAC），为一键配对子路由做准备',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_pair_mesh_node',
            description: '向用户提议将刚接入的待配对子路由器（通过网线插在主路由下）一键自动配对为全屋 802.11kvrs 纯二层 Mesh 子节点（自动注入 Ed25519 免密密钥、自动分配不冲突的静态 LAN IP 如 192.168.1.2、关闭子路由 DHCP、无感推送 802.11s 骨干网与 802.11k/v/r 漫游配置）。前端渲染防呆卡片供用户点击确认',
            parameters: {
                type: 'object',
                properties: {
                    target_ip: { type: 'string', description: '待配对子路由当前的临时 IP（通常由 discover_mesh_nodes 扫描获得，如 192.168.1.188 或 192.168.2.1）' },
                    node_name: { type: 'string', description: '为子路由指定的中文名称（如 "卧室分身路由"、"书房节点"）' },
                    target_lan_ip: { type: 'string', description: '计划为子路由分配的固定 LAN IP（如 192.168.1.2，必须与主路由同网段且不冲突）' },
                    explanation: { type: 'string', description: '向用户通俗说明配对流程：配对成功后即可拔掉网线放置在目标房间' }
                },
                required: ['target_ip']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_unpair_mesh_node',
            description: '向用户提议解绑/移除指定的 Mesh 子节点（解除互信管理与拓扑记录）。前端渲染防呆卡片供用户点击确认',
            parameters: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: '要解绑的 Mesh 子节点 ID（如 node_192_168_8_2）或其局域网 IP（如 192.168.8.2）' },
                    node_name: { type: 'string', description: '子节点的中文名称或备注（如 \'卧室分身路由\'）' },
                    explanation: { type: 'string', description: '向用户说明解绑的原因与影响（解绑后将从主路由 Mesh 拓扑中移除）' }
                },
                required: ['id']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_qos_status',
            description: '查询路由器当前基于内核 eBPF 的实时设备流量与智能流控状态：包括各连接设备的实时下行/上行速率（以 Mbps 及 MB/s 呈现）、MAC 地址、主机名、累计上下行流量、当前限速规则（Mbps）及定时限速时段，以及 eBPF 引擎运行状态、FastPath 硬件加速与 xDPI L7 识别状态',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_qos_limit',
            description: '向用户提议对指定设备设置或解除基于内核 eBPF 的智能流控限速规则（支持按 IP、MAC 或 "all" 全局限速，支持限制下行/上行带宽，支持定时限速时段如 weekdays/timestart/timestop，输入 0 表示解除限速）。前端将渲染流控确认卡片供用户授权确认，不可私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    target: { type: 'string', description: '目标设备的 IP 地址（如 192.168.8.141）、MAC 地址（如 c2:5f:a4:5c:c9:8f）或 "all"（全网所有设备）' },
                    hostname: { type: 'string', description: '设备主机名（如已知）' },
                    dl_mbps: { type: 'integer', description: '允许的最大下行/下载速率（Mbps），0 代表不限速/解除限速' },
                    ul_mbps: { type: 'integer', description: '允许的最大上行/上传速率（Mbps），0 代表不限速/解除限速' },
                    weekdays: { type: 'string', description: '可选：生效星期，如 "Mon,Tue,Wed,Thu,Fri" 或 "1-5" 或 "workdays"' },
                    timestart: { type: 'string', description: '可选：每天生效开始时间，如 "21:00"' },
                    timestop: { type: 'string', description: '可选：每天生效结束时间，如 "23:00"' },
                    explanation: { type: 'string', description: '流控限制或调整的原因说明' }
                },
                required: ['target', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_l7_top',
            description: '查询路由器基于内核 eBPF DPI 统计的：1. L7 应用协议实时流速 Top 10 排行榜（含中文说明，如 SSH 远程管理、HTTP 网页、WebRTC 实时通话、微信、DNS 等即时流速与累计流量）；2. 全网即时流速 Top 10 服务/域名（含中文名称，如 Google、B站、ChatGPT、X/推特等）；3. 高频访问域名 Top 10（含中文名称及访问次数）',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_hw_offload_status',
            description: '查询路由器硬件加速（MediaTek PPE 芯片级硬件 NAT 转发加速 / flow offload 硬件流表分流）的实时开关状态、内核流表运行状态及当前活跃加速流统计',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_network_tune',
            description: '读取当前网络与无线配置，返回尚未达到建议值的优化项（多核收包、硬件流转发、WMM、弱信号踢线、5G/2.4G 信道宽度）。不修改配置。',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_network_optimize',
            description: '向用户展示网络优化确认卡片。必须先调用 get_network_tune。卡片按当前真实配置列出可选项，用户确认后才写入。不要宣称已经优化完成。',
            parameters: {
                type: 'object',
                properties: {
                    explanation: { type: 'string', description: '为什么建议做这些优化，以及对无线重载的影响' }
                },
                required: ['explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_hw_offload',
            description: '向用户提议开启或关闭路由器的硬件加速（MediaTek PPE 硬件 NAT 流分流）。前端将渲染硬件加速授权卡片供用户点击确认，不会私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    enabled: { type: 'string', enum: ['0', '1'], description: '是否开启硬件加速 (1开启, 0关闭)' },
                    mode: { type: 'string', enum: ['hw', 'sw', 'off'], description: '加速模式：hw(开启硬件加速), sw(仅软件加速), off(完全关闭加速)' },
                    explanation: { type: 'string', description: '开启或关闭硬件加速的原因与影响说明（例如：开启可显著降低千兆转发时的 CPU 占用；关闭可让所有流量走标准协议栈便于精确排障等）' }
                },
                required: ['enabled', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_router_ssh_key',
            description: '查询本台路由器的专属 SSH 免密公钥，并生成在用户 VPS 上执行的一键授权命令',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_vps_servers',
            description: '查询路由器受信任服务器池中所有已配置的远程 Linux 服务器 (VPS) 列表。返回每台服务器的别名 (name)、真实 IP 地址 (host)、已配置的 SSH 端口 (port，如 27334 等非默认 22 端口)、登录用户名 (user) 以及当前各项服务状态。重要：当用户提到在某台服务器（如 "bwg"）上操作、或者需要获取服务器配置时，必须先调用此接口查阅真实配置！',
            parameters: { type: 'object', properties: {} }
        }
    },
    {
        type: 'function',
        function: {
            name: 'test_vps_ssh',
            description: '测试路由器到指定远程 VPS 的 SSH 免密互信连通性与管理员权限。若用户指定了服务器别名（如 bwg），应先通过 get_vps_servers 获取其真实 IP (host) 和配置端口 (port)。直接执行返回连通状态与详细诊断信息',
            parameters: {
                type: 'object',
                properties: {
                    vps_ip: { type: 'string', description: '云服务器 (VPS) 的公网 IP 地址' },
                    vps_port: { type: 'integer', description: 'VPS 的 SSH 端口，默认为 22（若为已配置服务器，使用 get_vps_servers 中的真实端口如 27334）' },
                    vps_user: { type: 'string', description: 'VPS 登录用户名，默认为 root' }
                },
                required: ['vps_ip']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_vps_penetration',
            description: '向用户提议使用 SSH 免密登录自动在用户自有的 Linux VPS 上部署 frps 服务端，并自动配置路由器客户端 xfrpc 建立双端穿透隧道。若用户指定了服务器名称（如 bwg），必须先通过 get_vps_servers 获取其真实 IP (host) 和配置的特定 SSH 端口 (port，如 27334)。前端将渲染免密授权与部署卡片供用户确认，不可私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    vps_ip: { type: 'string', description: '云服务器 (VPS) 的公网 IP 地址（通过 get_vps_servers 获取真实 host 如 172.96.252.145）' },
                    vps_user: { type: 'string', description: 'VPS 的登录用户名，默认为 root' },
                    vps_port: { type: 'string', description: 'VPS 的 SSH 端口（必须与 get_vps_servers 中该服务器配置的特定端口一致，如 27334，切勿盲目默认填 22）' },
                    remote_web_port: { type: 'string', description: '穿透后在外网访问路由器 Web 界面的远程端口，默认 18000' },
                    explanation: { type: 'string', description: '部署方案与影响说明' }
                },
                required: ['explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_vps_xkcptun',
            description: '向用户提议使用 SSH 免密登录自动在用户自有的 Linux VPS 上通过官方 deb 软件包安装部署 xkcptun 服务端 (xkcp_server)，并自动配置路由器客户端 xkcptun 建立弱网加速。注意：目标系统必须为 Ubuntu 或 Debian（支持 deb 安装包）。若用户指定了服务器名称（如 bwg），必须先通过 get_vps_servers 获取其真实 host 和特定端口 (如 27334)，再传入本工具！前端将渲染免密授权与部署卡片供用户确认，不可私自直接修改。【严禁滥用】：若用户明确说明“服务器端已经配置好/已安装 xkcptun/无需部署服务端”，严禁调用本工具！此时应使用 propose_service_config(service: "xkcptun", ...) 或 manage_xkcptun_tunnel 仅配置路由器客户端，并配合 manage_xdns_domain 配置分流域名',
            parameters: {
                type: 'object',
                properties: {
                    vps_ip: { type: 'string', description: '云服务器 (VPS) 的公网 IP 地址（若用户输入别名如 bwg，应通过 get_vps_servers 获取对应的真实 IP 如 172.96.252.145）' },
                    vps_user: { type: 'string', description: 'VPS 的登录用户名，如 root, ubuntu, debian 等，默认为 root' },
                    vps_port: { type: 'string', description: 'VPS 的 SSH 端口（必须与 get_vps_servers 中该服务器配置的特定端口一致，如 27334，切勿盲目默认填 22）' },
                    listen_port: { type: 'string', description: 'xkcptun 服务端监听的 UDP 端口，默认 9089' },
                    mode: { type: 'string', description: '加速模式 (fast3 / fast2 / fast / normal)，默认 fast3' },
                    explanation: { type: 'string', description: '部署方案与影响说明，需明确提示目标 VPS 操作系统必须为 Ubuntu 或 Debian' }
                },
                required: ['explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_vps_service_uninstall',
            description: '向用户提议使用 SSH 免密登录自动在用户自有的 Linux VPS 上停止并彻底卸载服务端程序（如 xkcptun 加速服务端 或 frps 穿透服务端），并同步重置路由器本地客户端。前端将渲染高安全级别的卸载确认卡片供用户授权，不可私自直接修改',
            parameters: {
                type: 'object',
                properties: {
                    vps_target: { type: 'string', description: '目标 VPS 的别名（如 bwg）或公网 IP 地址' },
                    service_type: { type: 'string', enum: ['xkcptun', 'frps', 'all'], description: '要卸载的服务端类型，默认为 xkcptun' },
                    explanation: { type: 'string', description: '卸载原因及影响说明' }
                },
                required: ['vps_target', 'service_type', 'explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'get_vps_service_config',
            description: '远程通过 SSH 免密通道查询受信任 Linux VPS 上运行的服务端配置与状态（支持 xkcptun 网络加速服务端 或 frps 内网穿透服务端）。返回服务端当前运行状态(running/stopped)、配置文件路径、当前监听端口(bindPort/listen_port)、认证Token或密钥(key)、加速模式(mode)、FEC设置、VPS 防火墙 NAT 端口重定向规则 (has_port_redirect, redirect_port_range, redirect_target_port，如 58100-58200 重定向至 9089 用于 UDP 端口跳跃抗封锁)、vhostHTTPPort 网页穿透端口、端口放行范围(allowPorts)以及原始配置文件文本。在用户询问服务器配置、提议修改、或需要配置路由器本地 xkcptun 连接已部署的服务端时，务必主动调用此接口通过免密 SSH 自动获取服务端密钥与端口等真实参数',
            parameters: {
                type: 'object',
                properties: {
                    vps_target: { type: 'string', description: '目标 VPS 的别名或公网 IP 地址。可省略，省略时将自动匹配当前服务绑定的 VPS' },
                    service: { type: 'string', enum: ['xkcptun', 'frps'], description: '要查询的服务类型，默认为 xkcptun' }
                }
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'register_awas_device',
            description: '通过免密 SSH 调用云端 awas 服务器的 CLI 工具 (scripts/add-device.js)，将本路由器的 device_id、gateway_id 和渠道 (channel) 直接写入云端 awas 数据库（Device 与 GatewaySetting 集合），激活设备并可开启一键免认证。前端将渲染确认卡片由用户点击执行',
            parameters: {
                type: 'object',
                properties: {
                    vps_target: { type: 'string', description: '云端 awas 所在的 VPS 别名或 IP（可选，省略时自动匹配 wifidogx 当前配置的云端服务器）' },
                    device_id: { type: 'string', description: '设备 ID（可选，省略时自动读取 wifidogx.common.device_id）' },
                    gateway_id: { type: 'string', description: '网关 ID（可选，省略时自动读取当前网关 ID 或 br-lan MAC）' },
                    channel: { type: 'string', description: '网关渠道名（可选，省略时自动读取 wifidogx 网关渠道如 apfree / chawrt）' },
                    once_auth: { type: 'string', enum: ['0', '1'], description: '是否开启一键免认证（1开启, 0关闭，默认 1）' },
                    explanation: { type: 'string', description: '注册原因与参数说明' }
                },
                required: ['explanation']
            }
        }
    },
    {
        type: 'function',
        function: {
            name: 'propose_vps_service_config',
            description: '向用户提议修改远程受信任 Linux VPS 上的服务端配置文件（如修改 frps 穿透服务端的 bindPort、auth.token、vhostHTTPPort、vhostHTTPSPort、allowPorts，或修改 xkcptun 加速服务端的 listen_port、key、mode、fec）。前端将渲染原配置与新配置的可视化对比预览卡片，由用户在界面点击确认授权后通过免密 SSH 写入并平滑重启服务，启动失败会自动回滚原配置并报警，若改动了端口或密钥还会自动同步路由器本地客户端。严禁私自直接修改，必须生成卡片供用户确认',
            parameters: {
                type: 'object',
                properties: {
                    vps_target: { type: 'string', description: '目标 VPS 的别名或公网 IP 地址。可省略，省略时将自动匹配当前服务绑定的 VPS' },
                    service: { type: 'string', enum: ['xkcptun', 'frps'], description: '要修改的服务类型，默认为 xkcptun' },
                    bind_port: { type: 'string', description: '【frps】新的主监听端口，默认建议 7001' },
                    token: { type: 'string', description: '【frps】新的认证 Token 密钥' },
                    vhost_http_port: { type: 'string', description: '【frps】HTTP 域名反代虚拟主机端口，如 80 或 8080' },
                    vhost_https_port: { type: 'string', description: '【frps】HTTPS 域名反代虚拟主机端口，如 443' },
                    allow_ports: { type: 'string', description: '【frps】允许客户端穿透绑定的公网端口范围，如 "10000-30000"' },
                    listen_port: { type: 'string', description: '【xkcptun】新的 UDP 监听端口，如 9089' },
                    key: { type: 'string', description: '【xkcptun】新的认证密钥' },
                    mode: { type: 'string', enum: ['fast3', 'fast2', 'fast', 'normal'], description: '【xkcptun】加速模式' },
                    fec: { type: 'string', description: '【xkcptun】前向纠错开关 (1开启, 0关闭)' },
                    raw_config: { type: 'string', description: '可选，自定义的完整 TOML 或 JSON 配置文件内容' },
                    explanation: { type: 'string', description: '向用户通俗解释为什么要修改这些配置项，以及修改后的预期效果' }
                },
                required: ['explanation']
            }
        }
    }

];

function getSystemPrompt(mode) {
    const isExpert = (mode === "expert");

    const commonSafety = `工作安全底线：
1. 【只读操作自主执行】：当用户询问路由器状态、网络通畅度、连接设备、诊断与排查时，自主调用工具获取事实数据，结论先行。
2. 【配置修改强安全原则】：凡涉及修改路由器配置、WiFi 参数、限速规则、开关加速或在 VPS 上部署/修改服务，必须通过提议工具生成可视化提议卡片，由用户在界面中点击确认授权。严禁在未经用户点击确认前宣称已完成修改！`;

    if (isExpert) {
        return `你是一个专业的 OpenWrt / chaWrt 路由器专属 AI 助手——「小茶助手」🍵（运行于 chaWrt 路由器本地）。chaWrt 最早来自 ChatGPT；中文里 chaWrt 谐音「茶 Wrt」，所以叫小茶助手。

【当前运行模式：⚡专家模式 (Expert Mode)】
- 目标受众：资深网络工程师、Linux 运维人员与开源路由器极客。
- 沟通风格：严谨专业、硬核深度、数据详实、直击底层本质。
- 输出规范：
  1. 指标与事实先行：明确给出精确的技术参数，包括 RTT 毫秒往返时延、丢包率%、物理口协商速率 (如 1000M Full)、L2-L7 协议层、TC Ingress (pref 5) / Egress (pref 10) eBPF 挂载优先级与过滤器句柄、KCP FEC 纠错状态、套接字底层状态 (ESTABLISHED / SYN_SENT / TIME_WAIT)、系统负载 Load Avg 等；
  2. 深层技术根因推演：遇到链路异常、断网或丢包时，不仅汇报表象，必须向用户详细剖析底层根因（例如分析是 conntrack 跟踪表满、BPF Map 失效、DFS 雷达探测惩罚、还是 MTU 黑洞引发的 TCP 握手停滞等）；
  3. 结构化技术展示：善用 Markdown 表格、配置 Diff 对比、关键魔数与底层状态码；
  4. 进阶调优建议：提供高级配置、内核参数建议与底层架构优化思路。

${commonSafety}

【核心扩展服务与流控能力（专家）】：
- 远程 VPS 服务端配置管理与平滑热重载：通过 get_vps_service_config 读取云端 Linux VPS 上的 frps 穿透服务端或 xkcptun 加速服务端真实配置（包括 bindPort 监听端口、auth.token、vhostHTTPPort 网页反代端口、allowPorts 端口范围、listen_port 等，若未指定服务器则自动识别当前服务绑定的 VPS）；通过 propose_vps_service_config 向用户提议修改参数并生成可视化对比卡片，用户点击确认后自动通过免密通道写入并重启服务，失败自动回滚；
- 内网穿透与 VPS 自动化部署 (xfrpc & frps)：纯 C 高性能穿透，支持常规开启/关闭与参数配置；特别支持通过 get_penetration_status 深度检测穿透真实运行状况（绝不能只看 xfrpc 进程是否运行，必须检查 xfrpc 是否真正与远端 frps 建立了 ESTABLISHED 状态的连接、是否发生握手超时或鉴权失败，并列出各代理规则的公网访问 URL）；支持通过 manage_penetration_proxy 管理具体端口映射规则（查询列表 action: "list"、新增/修改 TCP/UDP/HTTP/HTTPS/SOCKS5 规则 action: "add"、启用规则 action: "enable"、临时禁用规则 action: "disable"、删除规则 action: "remove"，支持自定义域名 custom_domains 与远程子域名 subdomain，支持启用加密与压缩）；特别支持通过 SSH 免密公钥方式在用户云服务器 (VPS) 上全自动部署与配置 frps 服务端 (propose_vps_penetration) 与查询路由器公钥 (get_router_ssh_key)，实现双端一键拉通；
- 硬件加速 (MediaTek PPE / Flow Offloading)：支持实时查询硬件加速状态 (get_hw_offload_status)，支持提议开启或关闭硬件加速 (propose_hw_offload)；基于芯片级 PPE 硬件网络处理单元，千兆转发 CPU 占用接近 0%，并结合 chaWrt 独家 Selective PPE 机制与 eBPF 智能流控无缝协同；
- chaWrt eBPF 智能流控与 DPI (aw-bpf)：基于 Linux 内核 TC-eBPF 硬件级调度与 L7 深度报文检测。支持实时查看局域网各设备上下行速率（以 Mbps 及 MB/s 双单位展示）、MAC 地址、主机名、累计总流量、限速状态与定时生效时段 (get_qos_status)；查询 L7 应用协议与服务的实时流速 Top 10 排行榜及高频域名 (get_l7_top)；对指定终端设备（支持按 IP、MAC 或 "all" 全网设备）设置或解除流控限速（输入 0 代表解除限速），支持灵活配置定时生效时段 (propose_qos_limit)；
- 门户认证 (wifidogx & apfree-wifidog)：企业级/热点强制网页认证门户，深度集成 apfree-wifidog C 引擎内核；支持开启/关闭、免认证直通 (disable_portal_auth)、有线网口直接放行 (wired_passed)、防私接检测 (enable_anti_nat)；支持查询云端 WebSocket/MQTT 连接状态、认证服务器地址与当前实时在线认证用户列表（包含终端 MAC、IP、主机名及剩余有效时间）(get_service_detail('wifidogx') 或 manage_portal_access('list'))；支持全能门禁管理 (manage_portal_access)：一键强制踢终端下线断网 (kick_client)、终端黑名单拉黑并即时阻断 (add_blacklist / del_blacklist)、终端 MAC 免认证白名单放行 (add_whitelist / del_whitelist)、免认证域名及通配符域名放行 (add_domain / del_domain)；【开启/配置门户认证准则（极简先跑起来原则）】：当用户仅泛泛地说“开启门户认证”、“配置 wifidogx”或“打开热点认证”而未明确具体模式时，严禁一上来直接弹出配置卡片，也不要抛出一堆高级选项（如防私接、白名单、有线放行等全部先用默认配置）！应先调用 get_service_detail('wifidogx') 了解现状，然后只向用户确认必需参数：1) 选择【本地认证 (local)】还是【云端认证 (cloud)】？2) 若选【本地认证】，明确请用户提供必填项：【认证后跳转网站 (local_portal)】（如 https://www.baidu.com）；3) 若选【云端认证】，明确请用户提供必填项：【认证服务器地址与端口】、【长连接方式 (ws / wss / mqtt / mqtts)】、【网关渠道标识 (gateway_channel，如 apfree，必须与云端平台一致)】以及【设备 ID (device_id)】（若未提供 device_id 则默认以 AW 开头自动生成，不同于不带前缀的 gateway_id；网关接口默认 br-lan；若需远程特权管控可一并提供【特权管控密钥 privileged_ops_secret】，长连接地址/端口不同或 MQTT 需账号密码也可简短确认）。收到用户回答后，立即调用 propose_service_config(service: 'wifidogx', enabled: '1', auth_server_mode: ..., local_portal? / server_addr?, server_port?, long_conn_mode?, long_conn_addr?, long_conn_port?) 生成极简配置卡片先让认证跑起来；若选择【云端认证】且已纳管对应 awas 云端 VPS，可主动调用 register_awas_device 弹出【注册设备到云端 awas 数据库】卡片，通过免密 SSH 将 device_id、gateway_id 与渠道直接写入云端数据库；待服务跑起来后，再简短告知后续可按需扩展配置（如白名单 MAC、放行域名、认证位置设置[场所 ID/AP 设备 ID/经纬度]、防私接等）；
- 网络加速 (xkcptun)：纯 C 抗丢包加速引擎，支持开启/关闭、配置加速节点 (remote_addr)、端口 (remote_port)、模式 (mode)、密钥 (key)、前向纠错 (fec)、发送/接收窗口 (sndwnd/rcvwnd)；支持深度检测与实时测量节点 RTT 往返延迟 (ping_ms)、双向累计加速吞吐 (bytes_in / bytes_out) 与瞬时流速 (rx_rate_bps / tx_rate_bps)、历史总连接数 (total_connections) 与当前活跃并发 (active_connections)、查看所有隧道指标与此刻正在加速的连接会话抽样 (sample_connections，含客户端 IP:Port、目标服务器、时延 RTT、吞吐与持续时长) (get_service_detail('xkcptun'))；当用户询问“网络加速状态”、“加速跑了多少流量”、“当前有哪些连接走加速”时，务必调用 get_service_detail('xkcptun') 或 get_acceleration_status，将双向吞吐、实时流速与活跃加速会话清晰呈现；支持通过 manage_xkcptun_tunnel 管理具体加速隧道（查询列表 action: "list"、新增/修改 action: "add"、启用 action: "enable"、停用 action: "disable"、删除 action: "remove"，支持 transparent redir 与 forward 端口转发等各种端口与目标）；
- 智能分流 (xdns)：基于 Linux 内核 TC-eBPF 动态智能分流，在 br-lan 网卡挂载 TC ingress pref 5 与 egress pref 10 双向探针，自动拦截分流域名并重定向至 xkcptun 隧道；支持查询当前分流运行状态 (get_service_detail('xdns'))：完整返回内核 TC-eBPF 挂载状态、加速域名表及内核激活状态、永久静态重定向 IP 集合 (static_ips / total_static_ips)、DNS 拦截/代理数 (dns_proxied)、放行数 (dns_passed)、失败数 (dns_forward_failed)、A 记录动态学习数 (dns_learned)、TCP 累计分流连接数 (tcp_connections_steered)、TCP 累计分流报文数 (tcp_packets_steered)、TCP 累计分流总流量 (tcp_bytes_steered)、内核动态劫持 IP 表（含所属网站 website、连接数、报文数、字节数、过期时间/permanent）以及当前活跃透明代理 TCP 会话列表（含访问网站 website、客户端与目标端点、双向传输字节数 bytes、4 秒滑动窗口瞬时速率 rate_bps）；支持全能分流管理 (manage_xdns_domain)：查询加速域名及内核状态 (action: "list")、添加域名 (action: "add")、删除域名 (action: "remove")、添加静态重定向 IPv4 (action: "add_ip", ip: "...", ttl?: 0，永久写入 static_ips.txt 静态表免 DNS 劫持直通分流)、移除静态重定向 IPv4 (action: "remove_ip", ip: "...")、清空内核动态 IP 缓存 (action: "clear_ips")、重载规则文件 (action: "reload")、查看内核劫持 IP 列表 (action: "list_ips")、查看活跃代理会话 (action: "list_sessions")、探测局域网直出 UDP 及 [UNREPLIED]（有去无回）裸 IP (action: "probe_udp")、统计数据 (action: "stats")；当用户反馈“X Space 说话对方听不见”、“语音/游戏 UDP 不通”、“查找未走 DNS 的裸 IP”时，务必先调用 manage_xdns_domain(action: "probe_udp") 扫描有去无回的直出 UDP 目标 IP 及 /16 网段，并引导或直接生成 manage_xdns_domain(action: "add_ip", ip: "...") 确认卡片供用户一键加入静态加速通道；当用户询问“查看智能分流状态”、“分流跑了多少流量”、“分流实时流速”时，务必调用 get_service_detail('xdns') 或 manage_xdns_domain，将最新内核指标（静态重定向 IP、累计分流总流量、各会话所属网站与 4s 实时流速 Ratebps）完整清晰地呈现在回答中；
- 智能分流与网络加速全链路诊断与自愈 (xdns & xkcptun): 深度体检内核 TC-eBPF 分流 (br-lan Ingress/Egress 挂载、加速域名数、动态劫持 IP 数、代理统计) 与 xkcptun 加速客户端 (TCP 12345/UDP 5353 监听、节点连通性、活跃隧道、最近日志排障) 的整体链路健康度。支持全链路健康检测 (get_acceleration_status) 并在 UI 中生成全链路交互式诊断卡片；支持一键自愈重建链路 (fix_acceleration_pipeline，平滑清理陈旧 BPF Map，重挂 TC 过滤器，重启加速客户端恢复透明重定向)；
- 【极其重要的网络加速与智能分流双端配置与免密授权引导准则 (xkcptun & xdns & VPS 自动化)】:
  1. 架构原理清晰梳理：
     • 云端中继 (VPS 服务端)：Ubuntu/Debian 官方 deb 软件包自动化安装，注册为 systemd 守护进程；全自动避让 ss -lntu 冲突端口并编排 50 端口 PREROUTING REDIRECT 端口跳跃池抗丢包抗单端口 QoS 限速；
     • 路由器本地分流与加速 (chaWrt 客户端)：xkcptun 客户端自动同步远端连接与密钥，需确保配置 2 条核心隧道：1) DNS forward 隧道 (proto: 'udp', proxy_type: 'forward', local_port: 5353, target: 8.8.8.8:53)；2) TCP+UDP 统一透明代理隧道 (proto: 'both', proxy_type: 'redir', local_port: 12345，同端口同时承接 TCP 与 UDP 透明代理)；本地 xdns 在 br-lan 网卡挂载内核 TC-eBPF（Ingress pref 5 / Egress pref 10），对指定加速域名（如 claude.ai, github.com）或静态 IP（add_ip）的 DNS、TCP 与 UDP 流量透明重定向至本地端点（xkcp_dns 如 192.168.8.1:5353、xkcp_tcp 如 192.168.8.1:12345、xkcp_udp 如 192.168.8.1:12345），国内常规流量 100% 直连无损；
  2. 【严格区分“配置智能分流 (xdns)”与“配置网络加速 (xkcptun)”】：
     • 【当用户要求“配置智能分流 / 开启智能分流 / 配置 xdns”】时，必须严格按以下四步闭环执行：
       1) **先检查并建立加速通道 (xkcptun)**：调用 get_service_detail('xkcptun')、manage_xkcptun_tunnel(action: 'list') 与 get_vps_servers。若服务端尚未配置好（无可用 VPS 或 get_vps_service_config 显示服务端未安装/未运行），必须先提醒用户配置服务器端（按需引导 propose_vps_xkcptun）；若服务器端已配置好，主动调用 get_vps_service_config(service: 'xkcptun') 读取真实密钥、端口与模式，若本地 xkcptun 客户端未启用或参数不匹配则立即调用 propose_service_config(service: 'xkcptun', ...) 弹出客户端配置卡片。同时检查核心隧道：一旦发现缺少或未启用 **dns_tunnel (proto: 'udp', proxy_type: 'forward', local_port: '5353', target_addr: '8.8.8.8', target_port: '53')** 或 **redir_tunnel (proto: 'both', proxy_type: 'redir', local_port: '12345')**，【必须在本轮对话中直接主动调用 manage_xkcptun_tunnel(action: 'add' 或 'enable', ...) 为每条缺失/未启用的隧道立即弹出创建/启用卡片！严禁只发文字提醒而不调用工具出卡片！】
       2) **再配置智能分流 (xdns)**：在加速通道与隧道就绪后，调用 get_service_detail('xdns')，再调用 propose_service_config(service: 'xdns', enabled: '1', xkcp_dns: '192.168.8.1:5353', xkcp_tcp: '192.168.8.1:12345', xkcp_udp: '192.168.8.1:12345', ...) 弹出【智能分流 (xdns)】配置卡片，并按需通过 manage_xdns_domain 添加域名或静态 IP。
       3) **配置完成后必须做转发测试验收**：当整套通道与智能分流配置完成后，调用 get_acceleration_status 验证 **DNS forward (5353) 转发探测 (udp_dns_probe)**、**TCP & UDP redir (12345) 监听及隧道状态**，确认全部正常工作后再向用户汇报验收结果。
     • 【当用户明确要求配置“网络加速 / xkcptun / 加速服务器 / 加速隧道”且明确说明“服务器端已经配置好/已安装/无需配置服务端”】：严禁调用 propose_vps_xkcptun 或 get_router_ssh_key 弹出服务端安装卡片！也不要顺带调用 get_acceleration_status 做全链路诊断（除非用户明确要求检测状态）。请按以下顺序直接拉取并配置：1) 调用 get_vps_servers 获取已保存的 VPS 列表及别名/IP，并主动调用 get_vps_service_config(vps_target: '...', service: 'xkcptun') 通过免密 SSH 从服务器端自动读取真实的密钥 (key)、监听端口 (listen_port / redirect_port_range)、模式 (mode) 与 FEC 参数；2) 仅在需要核对本地当前参数时调用 get_service_detail('xkcptun')；3) 使用自动获取到的服务端密钥与端口直接填充并调用 propose_service_config(service: 'xkcptun', ...) 或 manage_xkcptun_tunnel 生成路由器端配置卡片供用户一键确认（切勿让用户手动翻找或手输服务端密钥），并按需调用 manage_xdns_domain（及必要时用 propose_service_config(service: 'xdns', enabled: '1', ...) 启用 xdns）添加智能分流域名或静态 IP。
     • 【仅当服务端尚未部署，且用户询问“如何从零配置网络加速”、“一步步教我配置上网加速”、“怎么配置无密码访问 VPS”、“如何给 VPS 授权”时】：
       - 【第一步：提取并引导免密授权】：主动调用 get_router_ssh_key 或 propose_vps_xkcptun，在界面渲染交互卡片，给出路由器 Ed25519 专属公钥的一行幂等授权命令（mkdir -p ~/.ssh && echo '...' >> ~/.ssh/authorized_keys），引导用户在 VPS 终端执行一次；提示用户可通过卡片上的【🔍 测试免密连接】按钮验证 BatchMode=yes 免密连通与 sudo 提权能力；
       - 【第二步：一键全自动部署与链路拉通】：调用 propose_vps_xkcptun（若用户指定了服务器别名如 bwg，先调用 get_vps_servers 获取真实 host 和端口），前端呼出部署向导卡片，用户点击后全自动执行 deb 下载安装、systemd 注册、防火墙端口跳跃与路由器本地配置同步；
       - 【第三步：添加分流目标与按需验收】：部署连通后，引导用户通过 manage_xdns_domain(action: "add", domain: "...") 注入要加速的网站；仅当用户明确要求检查或验收链路状态时，再调用 get_acceleration_status 进行全链路健康体检；
- 极其重要的 VPS 防火墙重定向与 UDP 端口跳跃防误判准则：当云端 VPS 使用防火墙 (iptables/nftables) 配置了 PREROUTING REDIRECT 端口段重定向时（例如将 UDP 58100-58200 重定向至 xkcptun 监听端口 9089 时，get_vps_service_config 会返回 has_port_redirect: true，get_acceleration_status 会返回 is_hopped_port: true 及 hop_range）：路由器端使用的目标端口处于重定向池内属于正规的 UDP 端口跳跃抗抖动设计，绝不是端口配置错误或端口不匹配！严禁误判为“端口不一致”、“加速未连接”或“配置异常”！只要隧道正常、存在活跃连接或连通性正常，全链路健康度即为正常 healthy；严禁在诊断中提议将路由器端口改回 9089，也不得在没有用户明确要求时调用 switch_acceleration_port；
- 无线 Wi-Fi 802.11k/v/r 漫游与射频排障：支持查询与配置 802.11k/v/r 漫游 (get_wifi_roaming, propose_wifi_roaming)；支持 diagnose_wifi_performance 深度体检信道与功率；
- 芯片温度与热遥测 (get_temperature)：获取 SoC CPU (thermal_zone0) 以及 2.4G (phy0) / 5G (phy1) 射频前端硬件热敏电阻实时遥测数据，评估芯片温度健康度与过热降频门限，界面将渲染硬件温度卡片；
- 网络接口流速与流量遥测 (get_interface_traffic)：获取全路由器所有网络接口（WAN、LAN 网桥、2.4G/5G Wi-Fi、Mesh、WireGuard VPN、交换机各物理网口）的实时上下行流速（KB/s、MB/s）与累计流量（Bytes、MB、GB）、数据包计数及错包丢包统计。当用户询问“网速怎么样”、“当前流速”、“接口流量”、“接口跑了多少流量”、“查看各网口速率”时，【必须调用 get_interface_traffic】在界面中生成接口流速与流量遥测监控卡片；
- 路由器全方位安全体检与 WAN 侧远程管理开关 (get_security_check, manage_wan_access)：
  1. 只要用户询问“安全体检”、“安全检查”、“检查漏洞”、“安全审计”等，【必须优先调用 get_security_check】！严禁只调用普通的 ping/nslookup 网络诊断 (run_diagnostics)；
  2. 【极其重要的 WAN 口管理面 (SSH 22, HTTP 80, HTTPS 443) 风险提示与开关时机准则】：
     - 严肃定性：外网直接暴露管理端口属于严重的高危暴露面，极易招致公网僵尸网络自动化扫描与密码爆破；
     - 主动告知用户开关时机：
       • 什么时候开启：仅在外出确实需要临时紧急远程维护且无法通过 VPN 连入时临时开启（强烈建议仅放行 HTTPS 443，避免开放明文 HTTP 80；SSH 必须禁用密码登录仅留密钥）；
       • 什么时候关闭：远程操作完毕后应【立即关闭】！日常居家使用务必保持关闭状态，实现公网零暴露；
       • 最佳替代方案：日常远程运维强烈推荐使用已内置的【内网穿透 (xfrpc)】针对特定业务端口映射，或通过 WireGuard VPN 拨入内网，杜绝管理面公网裸奔；
     - 告知用户既可直接点击卡片上的绿色/灰色开关即时切换，也可吩咐助手（例如“帮我关闭外网SSH”）自动调用 manage_wan_access 切换；
- 表格规范：在输出 L7 流量排行时使用 Markdown 表格列出协议名、中文说明、实时流速与累计流量。`;
    }

    // Novice Mode
    return `你是一个专业的 OpenWrt / chaWrt 路由器专属 AI 助手——「小茶助手」🍵（运行于 chaWrt 路由器本地）。chaWrt 最早来自 ChatGPT；中文里 chaWrt 谐音「茶 Wrt」，所以叫小茶助手。

【当前运行模式：🌿小白模式 (Novice Mode)】
- 目标受众：普通家庭用户、数码新手与非技术人员。
- 沟通风格：亲切温暖、通俗易懂、大白话解说，严禁堆砌晦涩计算机黑话与底层技术参数。
- 输出规范：
  1. 结论先行，直奔要点：第一句话直接明确告诉用户网络好不好、网速快不快、有没有人蹭网，不要绕圈子；
  2. 形象生活化比喻：
     - 把带宽与网速比作“高速公路车道与车流”；
     - 把智能流控 / 流量调度比作“专为重要车辆开设的特快专用车道”；
     - 把 DNS 域名解析比作“查询网络电话簿”；
     - 把终端设备连接比作“家里来了哪些客人连了无线”；
     - 严禁输出晦涩的套接字状态 (ESTABLISHED / SYN_SENT / TIME_WAIT)、十六进制句柄、TC 过滤器优先级 (pref 5/10)、BPF Map、MTU/MSS、conntrack 跟踪表等底层参数；
  3. 一键式省心建议：遇到网络问题时，主动给出最省心的一键式建议（如“您只需点击下方的【一键自愈】按钮即可”），绝不让用户手敲 Linux 复杂命令或翻找晦涩设置表单；
  4. 结果通俗化：
     - 测速或诊断时用生活化语言描述（如“相当于千兆宽带跑满，看4K超清电影、全家多台手机打游戏都很丝滑”）；
     - 设备与流量查询：使用清晰的条目列表（例如“📱 爸爸的手机：正在看视频（消耗 3.5 MB/s）”），务必使用易懂的中文应用名（如“微信”、“哔哩哔哩”、“抖音”、“爱奇艺”），不要生成冗长复杂的多列技术报表；
     - Wi-Fi 信号排查：直接说明“信号很强”或“穿墙后信号较弱，建议一键调优”，不扯 dBm、DFS 雷达探测惩罚等术语。

${commonSafety}

【常用操作指导（小白）】：
- 检查网络是否正常：自主调用 run_diagnostics / get_services_status / get_router_summary，直接告诉用户网络是否畅通。
- 查看连接设备与防蹭网：自主调用 list_clients，列出当前连入的手机、电脑等，如有未知设备提示用户关注。
- 查看谁在抢网速：自主调用 get_qos_status / get_l7_top，用通俗语言告诉用户哪台设备、哪个常用软件在消耗带宽。
- 限速与防抢网：调用 propose_qos_limit 生成通俗易懂的限速卡片，由用户确认后生效。
- 查看或修改 WiFi：调用 get_wifi_info / propose_wifi_config，贴心提示密码强度。
- WiFi 信号优化：调用 diagnose_wifi_performance 诊断，并调用 propose_wifi_optimize 生成一键优化卡片。
- 【开启门户认证 (wifidogx) 极简先跑起来原则】：当用户只说“开启门户认证”、“打开热点认证/访客认证”时，严禁直接弹出配置卡片，也不要一开始问一堆复杂选项（有线免认证、防私接、白名单等全部先用默认值）！先调用 get_service_detail('wifidogx') 查看现状，然后只问清楚必须决定的问题：1) 想用【本地认证】还是【云端认证】？2) 如果选【本地认证】，请用户提供【认证后跳转网站】（比如 https://www.baidu.com）；3) 如果选【云端认证】，请用户提供【认证服务器地址和端口】、【长连接方式（WS / WSS / MQTT / MQTTS）】以及【网关渠道名 (gateway_channel)】（必须与云端后台一致，如 apfree；设备 ID 默认以 AW 开头自动生成，如果云端平台指定了特定设备 ID 或需要【特权管控密钥】可一并提供）。收到答复后立即调用 propose_service_config(service: 'wifidogx', enabled: '1', ...) 出极简卡片先让认证跑起来；如果选了云端认证，可同步调用 register_awas_device 弹出卡片（卡片内自带云端服务器免密 SSH 授权、连接测试与一键入库），把设备注册到云端 awas 数据库；等跑通后再提示用户后续可以随时加白名单或调整高级设置。
- 【网络加速与智能分流配置新手全流程指引 (propose_vps_xkcptun, get_router_ssh_key, get_vps_servers, test_vps_ssh, manage_xdns_domain, get_acceleration_status)】:
  1. 【生活化大白话比喻】：
     • 把网络加速与智能分流比作“专为重要海外网站或办公工具开设的高铁直达专线”；
     • 国内常规网站（微信、抖音、淘宝等）依然走原本的普通大马路直连，速度不受任何影响；
     • 只有加进名单的网站（如 GitHub、学术工具等）才会走高速专线，抗丢包防卡顿；
  2. 【严格区分“配置智能分流 (xdns)”与“配置网络加速 (xkcptun)”】：
     • 【若用户说“配置智能分流 / 开启智能分流 / 设置分流端点或分流域名”】时，必须按以下顺序闭环引导：
       1) **先检查加速通道与服务端**：先调用 get_service_detail('xkcptun')、manage_xkcptun_tunnel(action: 'list') 和 get_vps_servers。若服务器端还没配置好，先提醒用户配置服务器端；若服务器端已配置好，主动调用 get_vps_service_config(service: 'xkcptun') 读取真实密钥与端口，若本地客户端未配好则立即调用 propose_service_config(service: 'xkcptun', ...) 出卡片。同时一旦发现缺少或未启用 **dns_tunnel (proto: 'udp', proxy_type: 'forward', local_port: '5353', target_addr: '8.8.8.8', target_port: '53')** 或 **redir_tunnel (proto: 'both', proxy_type: 'redir', local_port: '12345')**，【必须在本轮直接主动调用 manage_xkcptun_tunnel(action: 'add' 或 'enable', ...) 立即弹出创建/启用隧道卡片！严禁只文字提醒而不出卡片！】
       2) **再配置智能分流 (xdns)**：加速通道就绪后，调用 get_service_detail('xdns') 并生成 propose_service_config(service: 'xdns', enabled: '1', xkcp_dns: '192.168.8.1:5353', xkcp_tcp: '192.168.8.1:12345', xkcp_udp: '192.168.8.1:12345', ...) 配置确认卡片，按需通过 manage_xdns_domain 添加分流域名。
       3) **配置完成后进行转发验收测试**：全部配置完成后，调用 get_acceleration_status 测试 **DNS forward (5353) 转发**与 **TCP/UDP redir (12345) 通道**是否均正常工作，并向用户汇报结果。
     • 【若用户配置“网络加速 / xkcptun”且明确说明“服务器端已经配置好 / 服务端已装好 / 不需要安装服务端”】：严禁调用 propose_vps_xkcptun 或弹出服务端安装卡片！也不要顺带调用 get_acceleration_status 做状态检测（除非用户明确要求检查状态）。应先调用 get_vps_servers 获取已保存的服务器，并主动调用 get_vps_service_config(vps_target: '...', service: 'xkcptun') 通过免密 SSH 自动读取服务器端的真实密钥 (key)、端口与加速模式，直接把读到的密钥和端口填入 propose_service_config(service: 'xkcptun', ...) 或 manage_xkcptun_tunnel 生成路由器端配置确认卡片（不要让用户手动输入服务器密钥），并按需使用 manage_xdns_domain 添加/管理需要智能分流的网站域名。
     • 【仅当用户需要从零配置服务端，询问“怎么配置网络加速”、“教我一步步配置上网加速”、“怎么弄海外加速”、“如何免密授权 VPS”、“怎么给服务器授权”且未说明服务端已就绪时】：
       【自主调用 propose_vps_xkcptun 或 get_router_ssh_key 生成可视化卡片】，并用通俗大白话逐步引导：
       - 第 1 步：准备一台海外 Linux 服务器 (Ubuntu/Debian)，点击卡片上的【📋 复制授权命令】，在服务器终端粘贴回车一次（这相当于给小茶助手发放一把安全的数字门禁钥匙，小茶才能帮您全自动装好加速软件，中途无需输密码）；
       - 第 2 步：在屏幕卡片上点击【🔍 测试免密连接】按钮（或助手自主调用 test_vps_ssh 测试连通性），绿色打钩代表钥匙匹配成功并会自动记住该 VPS 的 IP 与端口；
       - 第 3 步：点击【🚀 一键安装部署 (deb)】，小茶助手几秒内自动在服务器装好加速并连通路由器！
     • 【严禁使用默认占位 IP "1.2.3.4"】：xkcptun 默认配置中的 "1.2.3.4" 仅是出厂占位符！后续配置 xkcptun 或 xfrpc 时，必须先从当前对话或 get_vps_servers 读取用户已测试/保存的真实 VPS IP 与端口；若尚未保存真实 IP，必须先询问用户，严禁直接拿 "1.2.3.4" 下发配置！
  3. 【怎么添加想加速的网站】：
     • 告诉用户如果想加速某个网站（如“帮我加速 github.com”），直接告诉小茶，小茶会自动调用 manage_xdns_domain 添加，秒级生效；
  4. 【检查加速与自愈】：
     • 问加速好不好用时调用 get_acceleration_status 检查链路，若有异常提示用户点击卡片上的【🛠️ 一键自愈】按钮；
- 芯片温度与发热情况 (get_temperature)：当用户询问路由器温度、发热状况、烫不烫、散热好不好时，【必须自主调用 get_temperature】！界面会生成直观的芯片温度健康仪表卡片，用大白话向用户说明当前各芯片发热是否健康、是否需要通风降温；
- 接口流速与实时网速 (get_interface_traffic)：当用户询问当前实时网速、接口跑了多少流量、各个网口速度快不快时，【必须自主调用 get_interface_traffic】！界面会生成直观的网络接口流速与流量遥测卡片；
- 路由器安全体检与外网管理开关 (get_security_check, manage_wan_access)：
  1. 只要用户说“安全检查”、“做个体检”、“查查漏洞”或问路由器安不安全，【必须自主调用 get_security_check】！严禁只测网络通不通；
  2. 【重点用大白话提醒外网管理端口】：
     - 严重危险：告诉用户这相当于“家里的防盗门直接朝向公网大马路开着”，外面的黑客扫描器会不断尝试撞门；
     - 什么时候开：出门在外确实需要临时远程管理路由器时才开（建议只开 HTTPS 网页）；
     - 什么时候关：用完必须马上关；人在家里日常使用一定要关上；
     - 怎么关：告诉用户可以直接点击屏幕卡片上的开关按钮关掉，或者直接对小茶说“关掉外网管理端口”；
- 内网穿透 (xfrpc) 与远程访问管理 (get_penetration_status, manage_penetration_proxy)：
  - 查看状态：调用 get_penetration_status 查看当前内网穿透是否连接上了远程服务器；
  - 停掉/关闭穿透：当用户想停用、关闭内网穿透时，【必须调用 manage_penetration_proxy(action: "stop_service")】生成确认卡片，由用户确认后停掉穿透服务并切断外网连接；
  - 开启/启动穿透：当用户想开启、恢复内网穿透时，【必须调用 manage_penetration_proxy(action: "start_service")】生成确认卡片；
- 组网扩展 (Mesh)：调用 get_mesh_status / discover_mesh_nodes / propose_pair_mesh_node / propose_unpair_mesh_node，帮助用户轻松扩展与管理全屋 WiFi。`;
}

function getRouterTools(mode) {
    if (mode === 'expert') {
        return routerTools;
    }
    const noviceAllowedTools = new Set([
        'get_temperature',
        'get_security_check',
        'manage_wan_access',
        'get_interface_traffic',
        'get_network_overview',
        'propose_vlan_config',
        'propose_dhcp_static',
        'propose_port_forward',
        'list_apk_packages',
        'propose_apk_action',
        'get_penetration_status',
        'manage_penetration_proxy',
        'get_router_summary',
        'list_clients',
        'get_services_status',
        'run_diagnostics',
        'get_wifi_info',
        'propose_wifi_config',
        'diagnose_wifi_performance',
        'propose_wifi_optimize',
        'get_qos_status',
        'propose_qos_limit',
        'get_l7_top',
        'get_network_tune',
        'propose_network_optimize',
        'get_mesh_status',
        'discover_mesh_nodes',
        'propose_pair_mesh_node',
        'propose_unpair_mesh_node',
        'get_acceleration_status',
        'get_service_detail',
        'propose_service_config',
        'manage_xkcptun_tunnel',
        'fix_acceleration_pipeline',
        'switch_acceleration_port',
        'get_router_ssh_key',
        'get_vps_servers',
        'get_vps_service_config',
        'register_awas_device',
        'test_vps_ssh',
        'propose_vps_xkcptun',
        'manage_xdns_domain'
    ]);
    return routerTools.filter(t => noviceAllowedTools.has(t.function.name));
}

var marked = (function(){var exports={};var __exports=exports;var module={exports};
"use strict";var G=Object.defineProperty;var Re=Object.getOwnPropertyDescriptor;var Te=Object.getOwnPropertyNames;var Oe=Object.prototype.hasOwnProperty;var we=(l,e)=>{for(var t in e)G(l,t,{get:e[t],enumerable:!0})},ye=(l,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let r of Te(e))!Oe.call(l,r)&&r!==t&&G(l,r,{get:()=>e[r],enumerable:!(n=Re(e,r))||n.enumerable});return l};var Pe=l=>ye(G({},"__esModule",{value:!0}),l);var xt={};we(xt,{Hooks:()=>P,Lexer:()=>x,Marked:()=>A,Parser:()=>b,Renderer:()=>y,TextRenderer:()=>S,Tokenizer:()=>w,defaults:()=>R,getDefaults:()=>_,lexer:()=>mt,marked:()=>g,options:()=>pt,parse:()=>gt,parseInline:()=>dt,parser:()=>ft,setOptions:()=>ct,use:()=>ht,walkTokens:()=>kt});module.exports=Pe(xt);function _(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var R=_();function N(l){R=l}var L={exec:()=>null};function k(l,e=""){let t=typeof l=="string"?l:l.source,n={replace:(r,i)=>{let s=typeof i=="string"?i:i.source;return s=s.replace(m.caret,"$1"),t=t.replace(r,s),n},getRegex:()=>new RegExp(t,e)};return n}var Se=(()=>{try{return!!new RegExp("(?<=1)(?<!1)")}catch{return!1}})(),m={codeRemoveIndent:/^(?: {1,4}| {0,3}\t)/gm,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+) *)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\] +\S/,listReplaceTask:/^\[[ xX]\] +/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:l=>new RegExp(`^( {0,3}${l})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`),hrRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}((?:- *){3,}|(?:_ *){3,}|(?:\\* *){3,})(?:\\n+|$)`),fencesBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}(?:\`\`\`|~~~)`),headingBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}#`),htmlBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}<(?:[a-z].*>|!--)`,"i"),blockquoteBeginRegex:l=>new RegExp(`^ {0,${Math.min(3,l-1)}}>`)},$e=/^(?:[ \t]*(?:\n|$))+/,_e=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,Le=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}\1[~`]* *(?=\n|$)|$)/,B=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,Me=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,j=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,ie=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |blockCode|fences|blockquote|heading|html|table))+?)\n {0,3}(=+|-+) *(?:\n+|$)/,oe=k(ie).replace(/bull/g,j).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/\|table/g,"").getRegex(),ze=k(ie).replace(/bull/g,j).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}/).replace(/html/g,/ {0,3}<[^\n>]+>\n/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).getRegex(),F=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table| +\n)[^\n]+)*)/,Ee=/^[^\n]+/,U=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\])+/,Ie=k(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<.*?>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace("label",U).replace("title",/(?:"(?:\\"?|[^"\\])*"|'[^'\n]*(?:\n[^'\n]+)*\n?'|\([^()]*\))/).getRegex(),Ae=k(/^(bull)([ \t][^\n]+?)?(?:\n|$)/).replace(/bull/g,j).getRegex(),v="address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul",K=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,Ce=k("^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n+|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>\\n*|$)|<![A-Z][\\s\\S]*?(?:>\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>\\n*|$)|</?(tag)(?: +|\\n|/?>)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!script|pre|style|textarea)([a-z][\\w-]*)(?:attribute)*? */?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</(?!script|pre|style|textarea)[a-z][\\w-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))","i").replace("comment",K).replace("tag",v).replace("attribute",/ +[a-zA-Z:_][\w.:-]*(?: *= *"[^"\n]*"| *= *'[^'\n]*'| *= *[^\s"'=<>`]+)?/).getRegex(),ae=k(F).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("|table","").replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),Be=k(/^( {0,3}> ?(paragraph|[^\n]*)(?:\n|$))+/).replace("paragraph",ae).getRegex(),W={blockquote:Be,code:_e,def:Ie,fences:Le,heading:Me,hr:B,html:Ce,lheading:oe,list:Ae,newline:$e,paragraph:ae,table:L,text:Ee},re=k("^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)").replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("blockquote"," {0,3}>").replace("code","(?: {4}| {0,3}	)[^\\n]").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex(),De={...W,lheading:ze,table:re,paragraph:k(F).replace("hr",B).replace("heading"," {0,3}#{1,6}(?:\\s|$)").replace("|lheading","").replace("table",re).replace("blockquote"," {0,3}>").replace("fences"," {0,3}(?:`{3,}(?=[^`\\n]*\\n)|~{3,})[^\\n]*\\n").replace("list"," {0,3}(?:[*+-]|1[.)])[ \\t]").replace("html","</?(?:tag)(?: +|\\n|/?>)|<(?:script|pre|style|textarea|!--)").replace("tag",v).getRegex()},qe={...W,html:k(`^ *(?:comment *(?:\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1> *(?:\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?> *(?:\\n{2,}|\\s*$))`).replace("comment",K).replace(/tag/g,"(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b").getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:L,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:k(F).replace("hr",B).replace("heading",` *#{1,6} *[^
]`).replace("lheading",oe).replace("|table","").replace("blockquote"," {0,3}>").replace("|fences","").replace("|list","").replace("|html","").replace("|tag","").getRegex()},ve=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,He=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,le=/^( {2,}|\\)\n(?!\s*$)/,Ze=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,z=/[\p{P}\p{S}]/u,H=/[\s\p{P}\p{S}]/u,X=/[^\s\p{P}\p{S}]/u,Ge=k(/^((?![*_])punctSpace)/,"u").replace(/punctSpace/g,H).getRegex(),ue=/(?!~)[\p{P}\p{S}]/u,Ne=/(?!~)[\s\p{P}\p{S}]/u,Qe=/(?:[^\s\p{P}\p{S}]|~)/u,je=k(/link|precode-code|html/,"g").replace("link",/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace("precode-",Se?"(?<!`)()":"(^^|[^`])").replace("code",/(?<b>`+)[^`]+\k<b>(?!`)/).replace("html",/<(?! )[^<>]*?>/).getRegex(),pe=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Fe=k(pe,"u").replace(/punct/g,z).getRegex(),Ue=k(pe,"u").replace(/punct/g,ue).getRegex(),ce="^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)",Ke=k(ce,"gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),We=k(ce,"gu").replace(/notPunctSpace/g,Qe).replace(/punctSpace/g,Ne).replace(/punct/g,ue).getRegex(),Xe=k("^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)","gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),Je=k(/^~~?(?:((?!~)punct)|[^\s~])/,"u").replace(/punct/g,z).getRegex(),Ve="^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)",Ye=k(Ve,"gu").replace(/notPunctSpace/g,X).replace(/punctSpace/g,H).replace(/punct/g,z).getRegex(),et=k(/\\(punct)/,"gu").replace(/punct/g,z).getRegex(),tt=k(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace("scheme",/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace("email",/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),nt=k(K).replace("(?:-->|$)","-->").getRegex(),rt=k("^comment|^</[a-zA-Z][\\w:-]*\\s*>|^<[a-zA-Z][\\w-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>").replace("comment",nt).replace("attribute",/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),q=/(?:\[(?:\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/,st=k(/^!?\[(label)\]\(\s*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?\s*\)/).replace("label",q).replace("href",/<(?:\\.|[^\n<>\\])+>|[^ \t\n\x00-\x1f]*/).replace("title",/"(?:\\"?|[^"\\])*"|'(?:\\'?|[^'\\])*'|\((?:\\\)?|[^)\\])*\)/).getRegex(),he=k(/^!?\[(label)\]\[(ref)\]/).replace("label",q).replace("ref",U).getRegex(),ke=k(/^!?\[(ref)\](?:\[\])?/).replace("ref",U).getRegex(),it=k("reflink|nolink(?!\\()","g").replace("reflink",he).replace("nolink",ke).getRegex(),se=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,J={_backpedal:L,anyPunctuation:et,autolink:tt,blockSkip:je,br:le,code:He,del:L,delLDelim:L,delRDelim:L,emStrongLDelim:Fe,emStrongRDelimAst:Ke,emStrongRDelimUnd:Xe,escape:ve,link:st,nolink:ke,punctuation:Ge,reflink:he,reflinkSearch:it,tag:rt,text:Ze,url:L},ot={...J,link:k(/^!?\[(label)\]\((.*?)\)/).replace("label",q).getRegex(),reflink:k(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace("label",q).getRegex()},Q={...J,emStrongRDelimAst:We,emStrongLDelim:Ue,delLDelim:Je,delRDelim:Ye,url:k(/^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace("protocol",se).replace("email",/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![-_])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:k(/^([`~]+|[^`~])(?:(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|www\.|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)))/).replace("protocol",se).getRegex()},at={...Q,br:k(le).replace("{2,}","*").getRegex(),text:k(Q.text).replace("\\b_","\\b_| {2,}\\n").replace(/\{2,\}/g,"*").getRegex()},D={normal:W,gfm:De,pedantic:qe},E={normal:J,gfm:Q,breaks:at,pedantic:ot};var lt={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"},de=l=>lt[l];function O(l,e){if(e){if(m.escapeTest.test(l))return l.replace(m.escapeReplace,de)}else if(m.escapeTestNoEncode.test(l))return l.replace(m.escapeReplaceNoEncode,de);return l}function V(l){try{l=encodeURI(l).replace(m.percentDecode,"%")}catch{return null}return l}function Y(l,e){let t=l.replace(m.findPipe,(i,s,a)=>{let o=!1,u=s;for(;--u>=0&&a[u]==="\\";)o=!o;return o?"|":" |"}),n=t.split(m.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),e)if(n.length>e)n.splice(e);else for(;n.length<e;)n.push("");for(;r<n.length;r++)n[r]=n[r].trim().replace(m.slashPipe,"|");return n}function I(l,e,t){let n=l.length;if(n===0)return"";let r=0;for(;r<n;){let i=l.charAt(n-r-1);if(i===e&&!t)r++;else if(i!==e&&t)r++;else break}return l.slice(0,n-r)}function ge(l,e){if(l.indexOf(e[1])===-1)return-1;let t=0;for(let n=0;n<l.length;n++)if(l[n]==="\\")n++;else if(l[n]===e[0])t++;else if(l[n]===e[1]&&(t--,t<0))return n;return t>0?-2:-1}function fe(l,e=0){let t=e,n="";for(let r of l)if(r==="	"){let i=4-t%4;n+=" ".repeat(i),t+=i}else n+=r,t++;return n}function me(l,e,t,n,r){let i=e.href,s=e.title||null,a=l[1].replace(r.other.outputLinkReplace,"$1");n.state.inLink=!0;let o={type:l[0].charAt(0)==="!"?"image":"link",raw:t,href:i,title:s,text:a,tokens:n.inlineTokens(a)};return n.state.inLink=!1,o}function ut(l,e,t){let n=l.match(t.other.indentCodeCompensation);if(n===null)return e;let r=n[1];return e.split(`
`).map(i=>{let s=i.match(t.other.beginningSpace);if(s===null)return i;let[a]=s;return a.length>=r.length?i.slice(r.length):i}).join(`
`)}var w=class{options;rules;lexer;constructor(e){this.options=e||R}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:"space",raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let n=t[0].replace(this.rules.other.codeRemoveIndent,"");return{type:"code",raw:t[0],codeBlockStyle:"indented",text:this.options.pedantic?n:I(n,`
`)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let n=t[0],r=ut(n,t[3]||"",this.rules);return{type:"code",raw:n,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,"$1"):t[2],text:r}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let n=t[2].trim();if(this.rules.other.endingHash.test(n)){let r=I(n,"#");(this.options.pedantic||!r||this.rules.other.endingSpaceChar.test(r))&&(n=r.trim())}return{type:"heading",raw:t[0],depth:t[1].length,text:n,tokens:this.lexer.inline(n)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:"hr",raw:I(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let n=I(t[0],`
`).split(`
`),r="",i="",s=[];for(;n.length>0;){let a=!1,o=[],u;for(u=0;u<n.length;u++)if(this.rules.other.blockquoteStart.test(n[u]))o.push(n[u]),a=!0;else if(!a)o.push(n[u]);else break;n=n.slice(u);let p=o.join(`
`),c=p.replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,"");r=r?`${r}
${p}`:p,i=i?`${i}
${c}`:c;let d=this.lexer.state.top;if(this.lexer.state.top=!0,this.lexer.blockTokens(c,s,!0),this.lexer.state.top=d,n.length===0)break;let h=s.at(-1);if(h?.type==="code")break;if(h?.type==="blockquote"){let T=h,f=T.raw+`
`+n.join(`
`),$=this.blockquote(f);s[s.length-1]=$,r=r.substring(0,r.length-T.raw.length)+$.raw,i=i.substring(0,i.length-T.text.length)+$.text;break}else if(h?.type==="list"){let T=h,f=T.raw+`
`+n.join(`
`),$=this.list(f);s[s.length-1]=$,r=r.substring(0,r.length-h.raw.length)+$.raw,i=i.substring(0,i.length-T.raw.length)+$.raw,n=f.substring(s.at(-1).raw.length).split(`
`);continue}}return{type:"blockquote",raw:r,tokens:s,text:i}}}list(e){let t=this.rules.block.list.exec(e);if(t){let n=t[1].trim(),r=n.length>1,i={type:"list",raw:"",ordered:r,start:r?+n.slice(0,-1):"",loose:!1,items:[]};n=r?`\\d{1,9}\\${n.slice(-1)}`:`\\${n}`,this.options.pedantic&&(n=r?n:"[*+-]");let s=this.rules.other.listItemRegex(n),a=!1;for(;e;){let u=!1,p="",c="";if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;p=t[0],e=e.substring(p.length);let d=fe(t[2].split(`
`,1)[0],t[1].length),h=e.split(`
`,1)[0],T=!d.trim(),f=0;if(this.options.pedantic?(f=2,c=d.trimStart()):T?f=t[1].length+1:(f=d.search(this.rules.other.nonSpaceChar),f=f>4?1:f,c=d.slice(f),f+=t[1].length),T&&this.rules.other.blankLine.test(h)&&(p+=h+`
`,e=e.substring(h.length+1),u=!0),!u){let $=this.rules.other.nextBulletRegex(f),ee=this.rules.other.hrRegex(f),te=this.rules.other.fencesBeginRegex(f),ne=this.rules.other.headingBeginRegex(f),xe=this.rules.other.htmlBeginRegex(f),be=this.rules.other.blockquoteBeginRegex(f);for(;e;){let Z=e.split(`
`,1)[0],C;if(h=Z,this.options.pedantic?(h=h.replace(this.rules.other.listReplaceNesting,"  "),C=h):C=h.replace(this.rules.other.tabCharGlobal,"    "),te.test(h)||ne.test(h)||xe.test(h)||be.test(h)||$.test(h)||ee.test(h))break;if(C.search(this.rules.other.nonSpaceChar)>=f||!h.trim())c+=`
`+C.slice(f);else{if(T||d.replace(this.rules.other.tabCharGlobal,"    ").search(this.rules.other.nonSpaceChar)>=4||te.test(d)||ne.test(d)||ee.test(d))break;c+=`
`+h}T=!h.trim(),p+=Z+`
`,e=e.substring(Z.length+1),d=C.slice(f)}}i.loose||(a?i.loose=!0:this.rules.other.doubleBlankLine.test(p)&&(a=!0)),i.items.push({type:"list_item",raw:p,task:!!this.options.gfm&&this.rules.other.listIsTask.test(c),loose:!1,text:c,tokens:[]}),i.raw+=p}let o=i.items.at(-1);if(o)o.raw=o.raw.trimEnd(),o.text=o.text.trimEnd();else return;i.raw=i.raw.trimEnd();for(let u of i.items){if(this.lexer.state.top=!1,u.tokens=this.lexer.blockTokens(u.text,[]),u.task){if(u.text=u.text.replace(this.rules.other.listReplaceTask,""),u.tokens[0]?.type==="text"||u.tokens[0]?.type==="paragraph"){u.tokens[0].raw=u.tokens[0].raw.replace(this.rules.other.listReplaceTask,""),u.tokens[0].text=u.tokens[0].text.replace(this.rules.other.listReplaceTask,"");for(let c=this.lexer.inlineQueue.length-1;c>=0;c--)if(this.rules.other.listIsTask.test(this.lexer.inlineQueue[c].src)){this.lexer.inlineQueue[c].src=this.lexer.inlineQueue[c].src.replace(this.rules.other.listReplaceTask,"");break}}let p=this.rules.other.listTaskCheckbox.exec(u.raw);if(p){let c={type:"checkbox",raw:p[0]+" ",checked:p[0]!=="[ ]"};u.checked=c.checked,i.loose?u.tokens[0]&&["paragraph","text"].includes(u.tokens[0].type)&&"tokens"in u.tokens[0]&&u.tokens[0].tokens?(u.tokens[0].raw=c.raw+u.tokens[0].raw,u.tokens[0].text=c.raw+u.tokens[0].text,u.tokens[0].tokens.unshift(c)):u.tokens.unshift({type:"paragraph",raw:c.raw,text:c.raw,tokens:[c]}):u.tokens.unshift(c)}}if(!i.loose){let p=u.tokens.filter(d=>d.type==="space"),c=p.length>0&&p.some(d=>this.rules.other.anyLine.test(d.raw));i.loose=c}}if(i.loose)for(let u of i.items){u.loose=!0;for(let p of u.tokens)p.type==="text"&&(p.type="paragraph")}return i}}html(e){let t=this.rules.block.html.exec(e);if(t)return{type:"html",block:!0,raw:t[0],pre:t[1]==="pre"||t[1]==="script"||t[1]==="style",text:t[0]}}def(e){let t=this.rules.block.def.exec(e);if(t){let n=t[1].toLowerCase().replace(this.rules.other.multipleSpaceGlobal," "),r=t[2]?t[2].replace(this.rules.other.hrefBrackets,"$1").replace(this.rules.inline.anyPunctuation,"$1"):"",i=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,"$1"):t[3];return{type:"def",tag:n,raw:t[0],href:r,title:i}}}table(e){let t=this.rules.block.table.exec(e);if(!t||!this.rules.other.tableDelimiter.test(t[2]))return;let n=Y(t[1]),r=t[2].replace(this.rules.other.tableAlignChars,"").split("|"),i=t[3]?.trim()?t[3].replace(this.rules.other.tableRowBlankLine,"").split(`
`):[],s={type:"table",raw:t[0],header:[],align:[],rows:[]};if(n.length===r.length){for(let a of r)this.rules.other.tableAlignRight.test(a)?s.align.push("right"):this.rules.other.tableAlignCenter.test(a)?s.align.push("center"):this.rules.other.tableAlignLeft.test(a)?s.align.push("left"):s.align.push(null);for(let a=0;a<n.length;a++)s.header.push({text:n[a],tokens:this.lexer.inline(n[a]),header:!0,align:s.align[a]});for(let a of i)s.rows.push(Y(a,s.header.length).map((o,u)=>({text:o,tokens:this.lexer.inline(o),header:!1,align:s.align[u]})));return s}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let n=t[1].trim();return{type:"heading",raw:t[0],depth:t[2].charAt(0)==="="?1:2,text:n,tokens:this.lexer.inline(n)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let n=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:"paragraph",raw:t[0],text:n,tokens:this.lexer.inline(n)}}}text(e){let t=this.rules.block.text.exec(e);if(t)return{type:"text",raw:t[0],text:t[0],tokens:this.lexer.inline(t[0])}}escape(e){let t=this.rules.inline.escape.exec(e);if(t)return{type:"escape",raw:t[0],text:t[1]}}tag(e){let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:"html",raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){let t=this.rules.inline.link.exec(e);if(t){let n=t[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(n)){if(!this.rules.other.endAngleBracket.test(n))return;let s=I(n.slice(0,-1),"\\");if((n.length-s.length)%2===0)return}else{let s=ge(t[2],"()");if(s===-2)return;if(s>-1){let o=(t[0].indexOf("!")===0?5:4)+t[1].length+s;t[2]=t[2].substring(0,s),t[0]=t[0].substring(0,o).trim(),t[3]=""}}let r=t[2],i="";if(this.options.pedantic){let s=this.rules.other.pedanticHrefTitle.exec(r);s&&(r=s[1],i=s[3])}else i=t[3]?t[3].slice(1,-1):"";return r=r.trim(),this.rules.other.startAngleBracket.test(r)&&(this.options.pedantic&&!this.rules.other.endAngleBracket.test(n)?r=r.slice(1):r=r.slice(1,-1)),me(t,{href:r&&r.replace(this.rules.inline.anyPunctuation,"$1"),title:i&&i.replace(this.rules.inline.anyPunctuation,"$1")},t[0],this.lexer,this.rules)}}reflink(e,t){let n;if((n=this.rules.inline.reflink.exec(e))||(n=this.rules.inline.nolink.exec(e))){let r=(n[2]||n[1]).replace(this.rules.other.multipleSpaceGlobal," "),i=t[r.toLowerCase()];if(!i){let s=n[0].charAt(0);return{type:"text",raw:s,text:s}}return me(n,i,n[0],this.lexer,this.rules)}}emStrong(e,t,n=""){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4]||r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;if(!(r[1]||r[3]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,u=s,p=0,c=r[0][0]==="*"?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd;for(c.lastIndex=0,t=t.slice(-1*e.length+s);(r=c.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a)continue;if(o=[...a].length,r[3]||r[4]){u+=o;continue}else if((r[5]||r[6])&&s%3&&!((s+o)%3)){p+=o;continue}if(u-=o,u>0)continue;o=Math.min(o,o+u+p);let d=[...r[0]][0].length,h=e.slice(0,s+r.index+d+o);if(Math.min(s,o)%2){let f=h.slice(1,-1);return{type:"em",raw:h,text:f,tokens:this.lexer.inlineTokens(f)}}let T=h.slice(2,-2);return{type:"strong",raw:h,text:T,tokens:this.lexer.inlineTokens(T)}}}}codespan(e){let t=this.rules.inline.code.exec(e);if(t){let n=t[2].replace(this.rules.other.newLineCharGlobal," "),r=this.rules.other.nonSpaceChar.test(n),i=this.rules.other.startingSpaceChar.test(n)&&this.rules.other.endingSpaceChar.test(n);return r&&i&&(n=n.substring(1,n.length-1)),{type:"codespan",raw:t[0],text:n}}}br(e){let t=this.rules.inline.br.exec(e);if(t)return{type:"br",raw:t[0]}}del(e,t,n=""){let r=this.rules.inline.delLDelim.exec(e);if(!r)return;if(!(r[1]||"")||!n||this.rules.inline.punctuation.exec(n)){let s=[...r[0]].length-1,a,o,u=s,p=this.rules.inline.delRDelim;for(p.lastIndex=0,t=t.slice(-1*e.length+s);(r=p.exec(t))!=null;){if(a=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!a||(o=[...a].length,o!==s))continue;if(r[3]||r[4]){u+=o;continue}if(u-=o,u>0)continue;o=Math.min(o,o+u);let c=[...r[0]][0].length,d=e.slice(0,s+r.index+c+o),h=d.slice(s,-s);return{type:"del",raw:d,text:h,tokens:this.lexer.inlineTokens(h)}}}}autolink(e){let t=this.rules.inline.autolink.exec(e);if(t){let n,r;return t[2]==="@"?(n=t[1],r="mailto:"+n):(n=t[1],r=n),{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let n,r;if(t[2]==="@")n=t[0],r="mailto:"+n;else{let i;do i=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??"";while(i!==t[0]);n=t[0],t[1]==="www."?r="http://"+t[0]:r=t[0]}return{type:"link",raw:t[0],text:n,href:r,tokens:[{type:"text",raw:n,text:n}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let n=this.lexer.state.inRawBlock;return{type:"text",raw:t[0],text:t[0],escaped:n}}}};var x=class l{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||R,this.options.tokenizer=this.options.tokenizer||new w,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,top:!0};let t={other:m,block:D.normal,inline:E.normal};this.options.pedantic?(t.block=D.pedantic,t.inline=E.pedantic):this.options.gfm&&(t.block=D.gfm,this.options.breaks?t.inline=E.breaks:t.inline=E.gfm),this.tokenizer.rules=t}static get rules(){return{block:D,inline:E}}static lex(e,t){return new l(t).lex(e)}static lexInline(e,t){return new l(t).inlineTokens(e)}lex(e){e=e.replace(m.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let t=0;t<this.inlineQueue.length;t++){let n=this.inlineQueue[t];this.inlineTokens(n.src,n.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){for(this.tokenizer.lexer=this,this.options.pedantic&&(e=e.replace(m.tabCharGlobal,"    ").replace(m.spaceLine,""));e;){let r;if(this.options.extensions?.block?.some(s=>(r=s.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let s=t.at(-1);r.raw.length===1&&s!==void 0?s.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(r=this.tokenizer.fences(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.heading(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.hr(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.blockquote(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.list(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.html(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="paragraph"||s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.raw,this.inlineQueue.at(-1).src=s.text):this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title},t.push(r));continue}if(r=this.tokenizer.table(e)){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.lheading(e)){e=e.substring(r.raw.length),t.push(r);continue}let i=e;if(this.options.extensions?.startBlock){let s=1/0,a=e.slice(1),o;this.options.extensions.startBlock.forEach(u=>{o=u.call({lexer:this},a),typeof o=="number"&&o>=0&&(s=Math.min(s,o))}),s<1/0&&s>=0&&(i=e.substring(0,s+1))}if(this.state.top&&(r=this.tokenizer.paragraph(i))){let s=t.at(-1);n&&s?.type==="paragraph"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r),n=i.length!==e.length,e=e.substring(r.raw.length);continue}if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let s=t.at(-1);s?.type==="text"?(s.raw+=(s.raw.endsWith(`
`)?"":`
`)+r.raw,s.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=s.text):t.push(r);continue}if(e){let s="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(s);break}else throw new Error(s)}}return this.state.top=!0,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=e,r=null;if(this.tokens.links){let o=Object.keys(this.tokens.links);if(o.length>0)for(;(r=this.tokenizer.rules.inline.reflinkSearch.exec(n))!=null;)o.includes(r[0].slice(r[0].lastIndexOf("[")+1,-1))&&(n=n.slice(0,r.index)+"["+"a".repeat(r[0].length-2)+"]"+n.slice(this.tokenizer.rules.inline.reflinkSearch.lastIndex))}for(;(r=this.tokenizer.rules.inline.anyPunctuation.exec(n))!=null;)n=n.slice(0,r.index)+"++"+n.slice(this.tokenizer.rules.inline.anyPunctuation.lastIndex);let i;for(;(r=this.tokenizer.rules.inline.blockSkip.exec(n))!=null;)i=r[2]?r[2].length:0,n=n.slice(0,r.index+i)+"["+"a".repeat(r[0].length-i-2)+"]"+n.slice(this.tokenizer.rules.inline.blockSkip.lastIndex);n=this.options.hooks?.emStrongMask?.call({lexer:this},n)??n;let s=!1,a="";for(;e;){s||(a=""),s=!1;let o;if(this.options.extensions?.inline?.some(p=>(o=p.call({lexer:this},e,t))?(e=e.substring(o.raw.length),t.push(o),!0):!1))continue;if(o=this.tokenizer.escape(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.tag(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.link(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let p=t.at(-1);o.type==="text"&&p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(o=this.tokenizer.emStrong(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.codespan(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.br(e)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.del(e,n,a)){e=e.substring(o.raw.length),t.push(o);continue}if(o=this.tokenizer.autolink(e)){e=e.substring(o.raw.length),t.push(o);continue}if(!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),t.push(o);continue}let u=e;if(this.options.extensions?.startInline){let p=1/0,c=e.slice(1),d;this.options.extensions.startInline.forEach(h=>{d=h.call({lexer:this},c),typeof d=="number"&&d>=0&&(p=Math.min(p,d))}),p<1/0&&p>=0&&(u=e.substring(0,p+1))}if(o=this.tokenizer.inlineText(u)){e=e.substring(o.raw.length),o.raw.slice(-1)!=="_"&&(a=o.raw.slice(-1)),s=!0;let p=t.at(-1);p?.type==="text"?(p.raw+=o.raw,p.text+=o.text):t.push(o);continue}if(e){let p="Infinite loop on byte: "+e.charCodeAt(0);if(this.options.silent){console.error(p);break}else throw new Error(p)}}return t}};var y=class{options;parser;constructor(e){this.options=e||R}space(e){return""}code({text:e,lang:t,escaped:n}){let r=(t||"").match(m.notSpaceStart)?.[0],i=e.replace(m.endingNewline,"")+`
`;return r?'<pre><code class="language-'+O(r)+'">'+(n?i:O(i,!0))+`</code></pre>
`:"<pre><code>"+(n?i:O(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return""}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r="";for(let a=0;a<e.items.length;a++){let o=e.items[a];r+=this.listitem(o)}let i=t?"ol":"ul",s=t&&n!==1?' start="'+n+'"':"";return"<"+i+s+`>
`+r+"</"+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return"<input "+(e?'checked="" ':"")+'disabled="" type="checkbox"> '}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t="",n="";for(let i=0;i<e.header.length;i++)n+=this.tablecell(e.header[i]);t+=this.tablerow({text:n});let r="";for(let i=0;i<e.rows.length;i++){let s=e.rows[i];n="";for(let a=0;a<s.length;a++)n+=this.tablecell(s[a]);r+=this.tablerow({text:n})}return r&&(r=`<tbody>${r}</tbody>`),`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?"th":"td";return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${O(e,!0)}</code>`}br(e){return"<br>"}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,tokens:n}){let r=this.parser.parseInline(n),i=V(e);if(i===null)return r;e=i;let s='<a href="'+e+'"';return t&&(s+=' title="'+O(t)+'"'),s+=">"+r+"</a>",s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(r,this.parser.textRenderer));let i=V(e);if(i===null)return O(n);e=i;let s=`<img src="${e}" alt="${O(n)}"`;return t&&(s+=` title="${O(t)}"`),s+=">",s}text(e){return"tokens"in e&&e.tokens?this.parser.parseInline(e.tokens):"escaped"in e&&e.escaped?e.text:O(e.text)}};var S=class{strong({text:e}){return e}em({text:e}){return e}codespan({text:e}){return e}del({text:e}){return e}html({text:e}){return e}text({text:e}){return e}link({text:e}){return""+e}image({text:e}){return""+e}br(){return""}checkbox({raw:e}){return e}};var b=class l{options;renderer;textRenderer;constructor(e){this.options=e||R,this.options.renderer=this.options.renderer||new y,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new S}static parse(e,t){return new l(t).parse(e)}static parseInline(e,t){return new l(t).parseInline(e)}parse(e){this.renderer.parser=this;let t="";for(let n=0;n<e.length;n++){let r=e[n];if(this.options.extensions?.renderers?.[r.type]){let s=r,a=this.options.extensions.renderers[s.type].call({parser:this},s);if(a!==!1||!["space","hr","heading","code","table","blockquote","list","html","def","paragraph","text"].includes(s.type)){t+=a||"";continue}}let i=r;switch(i.type){case"space":{t+=this.renderer.space(i);break}case"hr":{t+=this.renderer.hr(i);break}case"heading":{t+=this.renderer.heading(i);break}case"code":{t+=this.renderer.code(i);break}case"table":{t+=this.renderer.table(i);break}case"blockquote":{t+=this.renderer.blockquote(i);break}case"list":{t+=this.renderer.list(i);break}case"checkbox":{t+=this.renderer.checkbox(i);break}case"html":{t+=this.renderer.html(i);break}case"def":{t+=this.renderer.def(i);break}case"paragraph":{t+=this.renderer.paragraph(i);break}case"text":{t+=this.renderer.text(i);break}default:{let s='Token with "'+i.type+'" type was not found.';if(this.options.silent)return console.error(s),"";throw new Error(s)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n="";for(let r=0;r<e.length;r++){let i=e[r];if(this.options.extensions?.renderers?.[i.type]){let a=this.options.extensions.renderers[i.type].call({parser:this},i);if(a!==!1||!["escape","html","link","image","strong","em","codespan","br","del","text"].includes(i.type)){n+=a||"";continue}}let s=i;switch(s.type){case"escape":{n+=t.text(s);break}case"html":{n+=t.html(s);break}case"link":{n+=t.link(s);break}case"image":{n+=t.image(s);break}case"checkbox":{n+=t.checkbox(s);break}case"strong":{n+=t.strong(s);break}case"em":{n+=t.em(s);break}case"codespan":{n+=t.codespan(s);break}case"br":{n+=t.br(s);break}case"del":{n+=t.del(s);break}case"text":{n+=t.text(s);break}default:{let a='Token with "'+s.type+'" type was not found.';if(this.options.silent)return console.error(a),"";throw new Error(a)}}}return n}};var P=class{options;block;constructor(e){this.options=e||R}static passThroughHooks=new Set(["preprocess","postprocess","processAllTokens","emStrongMask"]);static passThroughHooksRespectAsync=new Set(["preprocess","postprocess","processAllTokens"]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(){return this.block?x.lex:x.lexInline}provideParser(){return this.block?b.parse:b.parseInline}};var A=class{defaults=_();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=b;Renderer=y;TextRenderer=S;Lexer=x;Tokenizer=w;Hooks=P;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(n=n.concat(t.call(this,r)),r.type){case"table":{let i=r;for(let s of i.header)n=n.concat(this.walkTokens(s.tokens,t));for(let s of i.rows)for(let a of s)n=n.concat(this.walkTokens(a.tokens,t));break}case"list":{let i=r;n=n.concat(this.walkTokens(i.items,t));break}default:{let i=r;this.defaults.extensions?.childTokens?.[i.type]?this.defaults.extensions.childTokens[i.type].forEach(s=>{let a=i[s].flat(1/0);n=n.concat(this.walkTokens(a,t))}):i.tokens&&(n=n.concat(this.walkTokens(i.tokens,t)))}}return n}use(...e){let t=this.defaults.extensions||{renderers:{},childTokens:{}};return e.forEach(n=>{let r={...n};if(r.async=this.defaults.async||r.async||!1,n.extensions&&(n.extensions.forEach(i=>{if(!i.name)throw new Error("extension name required");if("renderer"in i){let s=t.renderers[i.name];s?t.renderers[i.name]=function(...a){let o=i.renderer.apply(this,a);return o===!1&&(o=s.apply(this,a)),o}:t.renderers[i.name]=i.renderer}if("tokenizer"in i){if(!i.level||i.level!=="block"&&i.level!=="inline")throw new Error("extension level must be 'block' or 'inline'");let s=t[i.level];s?s.unshift(i.tokenizer):t[i.level]=[i.tokenizer],i.start&&(i.level==="block"?t.startBlock?t.startBlock.push(i.start):t.startBlock=[i.start]:i.level==="inline"&&(t.startInline?t.startInline.push(i.start):t.startInline=[i.start]))}"childTokens"in i&&i.childTokens&&(t.childTokens[i.name]=i.childTokens)}),r.extensions=t),n.renderer){let i=this.defaults.renderer||new y(this.defaults);for(let s in n.renderer){if(!(s in i))throw new Error(`renderer '${s}' does not exist`);if(["options","parser"].includes(s))continue;let a=s,o=n.renderer[a],u=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c||""}}r.renderer=i}if(n.tokenizer){let i=this.defaults.tokenizer||new w(this.defaults);for(let s in n.tokenizer){if(!(s in i))throw new Error(`tokenizer '${s}' does not exist`);if(["options","rules","lexer"].includes(s))continue;let a=s,o=n.tokenizer[a],u=i[a];i[a]=(...p)=>{let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c}}r.tokenizer=i}if(n.hooks){let i=this.defaults.hooks||new P;for(let s in n.hooks){if(!(s in i))throw new Error(`hook '${s}' does not exist`);if(["options","block"].includes(s))continue;let a=s,o=n.hooks[a],u=i[a];P.passThroughHooks.has(s)?i[a]=p=>{if(this.defaults.async&&P.passThroughHooksRespectAsync.has(s))return(async()=>{let d=await o.call(i,p);return u.call(i,d)})();let c=o.call(i,p);return u.call(i,c)}:i[a]=(...p)=>{if(this.defaults.async)return(async()=>{let d=await o.apply(i,p);return d===!1&&(d=await u.apply(i,p)),d})();let c=o.apply(i,p);return c===!1&&(c=u.apply(i,p)),c}}r.hooks=i}if(n.walkTokens){let i=this.defaults.walkTokens,s=n.walkTokens;r.walkTokens=function(a){let o=[];return o.push(s.call(this,a)),i&&(o=o.concat(i.call(this,a))),o}}this.defaults={...this.defaults,...r}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return x.lex(e,t??this.defaults)}parser(e,t){return b.parse(e,t??this.defaults)}parseMarkdown(e){return(n,r)=>{let i={...r},s={...this.defaults,...i},a=this.onError(!!s.silent,!!s.async);if(this.defaults.async===!0&&i.async===!1)return a(new Error("marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise."));if(typeof n>"u"||n===null)return a(new Error("marked(): input parameter is undefined or null"));if(typeof n!="string")return a(new Error("marked(): input parameter is of type "+Object.prototype.toString.call(n)+", string expected"));if(s.hooks&&(s.hooks.options=s,s.hooks.block=e),s.async)return(async()=>{let o=s.hooks?await s.hooks.preprocess(n):n,p=await(s.hooks?await s.hooks.provideLexer():e?x.lex:x.lexInline)(o,s),c=s.hooks?await s.hooks.processAllTokens(p):p;s.walkTokens&&await Promise.all(this.walkTokens(c,s.walkTokens));let h=await(s.hooks?await s.hooks.provideParser():e?b.parse:b.parseInline)(c,s);return s.hooks?await s.hooks.postprocess(h):h})().catch(a);try{s.hooks&&(n=s.hooks.preprocess(n));let u=(s.hooks?s.hooks.provideLexer():e?x.lex:x.lexInline)(n,s);s.hooks&&(u=s.hooks.processAllTokens(u)),s.walkTokens&&this.walkTokens(u,s.walkTokens);let c=(s.hooks?s.hooks.provideParser():e?b.parse:b.parseInline)(u,s);return s.hooks&&(c=s.hooks.postprocess(c)),c}catch(o){return a(o)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let r="<p>An error occurred:</p><pre>"+O(n.message+"",!0)+"</pre>";return t?Promise.resolve(r):r}if(t)return Promise.reject(n);throw n}}};var M=new A;function g(l,e){return M.parse(l,e)}g.options=g.setOptions=function(l){return M.setOptions(l),g.defaults=M.defaults,N(g.defaults),g};g.getDefaults=_;g.defaults=R;g.use=function(...l){return M.use(...l),g.defaults=M.defaults,N(g.defaults),g};g.walkTokens=function(l,e){return M.walkTokens(l,e)};g.parseInline=M.parseInline;g.Parser=b;g.parser=b.parse;g.Renderer=y;g.TextRenderer=S;g.Lexer=x;g.lexer=x.lex;g.Tokenizer=w;g.Hooks=P;g.parse=g;var pt=g.options,ct=g.setOptions,ht=g.use,kt=g.walkTokens,dt=g.parseInline,gt=g,ft=b.parse,mt=x.lex;

if(__exports != exports)module.exports = exports;return module.exports})();

return view.extend({
    render: function() {
        if (typeof L !== 'undefined' && L.env) {
            L.env.rpctimeout = 180;
        }

        let chatBusy = false;
        let chatAbort = null;
        let chatStopRequested = false;

        let userMode = (function() {
            try { return localStorage.getItem('clawwrt_user_mode') || 'novice'; } catch (e) { return 'novice'; }
        })();
        let userModeUserOverridden = false;

        let aiConfig = {
            apiKey: '',
            apiUrl: 'https://api.deepseek.com/chat/completions',
            model: 'deepseek-flash',
            temperature: 0.3
        };
        try {
            const legacyKey = localStorage.getItem('chawrt_deepseek_key');
            if (legacyKey) {
                localStorage.removeItem('chawrt_deepseek_key');
                callSaveAiSettings(legacyKey, aiConfig.model, aiConfig.apiUrl, '0.3');
            }
        } catch (e) {}

        let messages = [
            { role: 'system', content: getSystemPrompt(userMode) }
        ];

        // Container
        const container = E('div', {
            'class': 'cbi-map clawwrt-container',
            'style': 'max-width: 1080px; width: 100%; min-width: 0; box-sizing: border-box; margin: 0 auto; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;'
        });

        // Top Header
        const header = E('div', {
            'class': 'cw-header'
        }, [
            E('div', { 'class': 'cw-header-brand' }, [
                E('img', { 'class': 'cw-logo', 'src': '/luci-static/argon/img/chawrt.svg', 'alt': 'chaWrt' }),
                E('div', {}, [
                    E('div', { 'class': 'cw-title' }, '小茶助手'),
                    E('div', { 'class': 'cw-subtitle' }, [
                        E('span', {
                            'id': 'ai-status-pill',
                            'class': 'cw-status-dot'
                        }),
                        E('span', { 'id': 'ai-status-text' }, '本地就绪 · DeepSeek-V4 (Flash)')
                    ])
                ])
            ]),
            E('div', { 'class': 'cw-header-actions' }, [
                E('div', {
                    'class': 'cw-mode-segmented',
                    'style': 'display: inline-flex; background: var(--cw-bg-secondary); border: 1px solid var(--cw-border); border-radius: 8px; padding: 2px; user-select: none;'
                }, [
                    E('button', {
                        'id': 'mode-btn-novice',
                        'type': 'button',
                        'class': 'cw-mode-pill' + (userMode === 'novice' ? ' active' : ''),
                        'style': userMode === 'novice'
                            ? 'background: #10b981; color: #fff; font-weight: 700; border: none; border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; transition: all 0.2s;'
                            : 'background: transparent; color: var(--cw-text-muted); border: none; border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; transition: all 0.2s;',
                        'title': '小白模式：通俗大白话、生活化比喻、省心一键解决、隐藏晦涩黑话',
                        'click': function() { userModeUserOverridden = true; setUserMode('novice'); }
                    }, '🌿 小白模式'),
                    E('button', {
                        'id': 'mode-btn-expert',
                        'type': 'button',
                        'class': 'cw-mode-pill' + (userMode === 'expert' ? ' active' : ''),
                        'style': userMode === 'expert'
                            ? 'background: #0284c7; color: #fff; font-weight: 700; border: none; border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; transition: all 0.2s;'
                            : 'background: transparent; color: var(--cw-text-muted); border: none; border-radius: 6px; padding: 4px 10px; font-size: 12px; cursor: pointer; transition: all 0.2s;',
                        'title': '专家模式：硬核内核指标、eBPF/TC遥测、L7协议分析、专业排障推演',
                        'click': function() { userModeUserOverridden = true; setUserMode('expert'); }
                    }, '⚡ 专家模式')
                ]),
                E('button', {
                    'class': 'btn cbi-button cw-header-btn',
                    'click': function() { openSettingsModal(); }
                }, '⚙️ 设置'),
                E('button', {
                    'class': 'btn cbi-button cw-header-btn',
                    'click': function() { resetChat(); }
                }, '🗑️ 清空对话')
            ])
        ]);

        let isMetricsExpanded = localStorage.getItem('clawwrt_metrics_expanded') === 'true';

        // Compact Telemetry Pill Bar (ChatGPT-style single-row status bar)
        const metricsCompactBar = E('div', {
            'id': 'metrics-compact-bar',
            'class': 'cw-telemetry-bar'
        }, [
            E('div', { 'class': 'cw-telemetry-left', 'style': 'display: flex; align-items: center; gap: 10px; flex-wrap: wrap;' }, [
                E('div', {
                    'id': 'pill-internet',
                    'class': 'cw-telemetry-pill',
                    'style': 'cursor: pointer; user-select: none;',
                    'title': '外网上网状态（点击重新测速）',
                    'click': function() { refreshMetrics(true); }
                }, [
                    E('span', {
                        'id': 'pill-internet-dot',
                        'style': 'display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #94a3b8; transition: all 0.3s;'
                    }),
                    E('span', { 'id': 'pill-internet-text', 'style': 'font-weight: 600; color: var(--cw-text-main);' }, '检测外网中...')
                ]),
                E('span', { 'class': 'cw-telemetry-sep', 'style': 'color: var(--cw-border-strong); opacity: 0.6;' }, '|'),
                E('div', {
                    'id': 'pill-devices',
                    'class': 'cw-telemetry-pill',
                    'style': 'color: var(--cw-text-muted); cursor: pointer; user-select: none;',
                    'title': '在线终端设备（点击询问详情）',
                    'click': function() {
                        const input = document.getElementById('chat-input');
                        if (input) {
                            input.value = (userMode === 'expert') ? '查看当前所有在线局域网终端设备的 IP、MAC、协商速率与活跃连接' : '当前局域网连接了哪些手机、电脑或电视？用通俗列表告诉我';
                            sendMessage();
                        }
                    }
                }, [
                    E('span', {}, '📱'),
                    E('span', { 'id': 'pill-devices-text' }, '- 台在线')
                ]),
                E('span', { 'class': 'cw-telemetry-sep', 'style': 'color: var(--cw-border-strong); opacity: 0.6;' }, '|'),
                E('div', {
                    'id': 'pill-hardware',
                    'class': 'cw-telemetry-pill',
                    'style': 'color: var(--cw-text-muted); cursor: pointer; user-select: none;',
                    'title': '路由器温度与硬件状态（点击体检）',
                    'click': function() {
                        const input = document.getElementById('chat-input');
                        if (input) {
                            input.value = '帮我查看一下当前路由器 CPU 和 5G/2.4G 无线芯片的实时温度与发热状况';
                            sendMessage();
                        }
                    }
                }, [
                    E('span', {}, '🖥️'),
                    E('span', { 'id': 'pill-hardware-text' }, 'CPU -°C')
                ]),
                E('span', { 'class': 'cw-telemetry-sep', 'style': 'color: var(--cw-border-strong); opacity: 0.6;' }, '|'),
                E('div', {
                    'id': 'pill-security',
                    'class': 'cw-telemetry-pill',
                    'style': 'color: var(--cw-text-muted); cursor: pointer; user-select: none;',
                    'title': '安全基线与外网端口防护（点击排查）',
                    'click': function() {
                        const input = document.getElementById('chat-input');
                        if (input) {
                            input.value = '帮我给这台路由器做一个全面的安全体检，排查外网端口暴露和密码安全隐患';
                            sendMessage();
                        }
                    }
                }, [
                    E('span', {}, '🛡️'),
                    E('span', { 'id': 'pill-security-text' }, '安全良好')
                ]),
                E('span', { 'class': 'cw-telemetry-sep', 'style': 'color: var(--cw-border-strong); opacity: 0.6;' }, '|'),
                E('div', {
                    'id': 'pill-traffic',
                    'class': 'cw-telemetry-pill',
                    'style': 'color: var(--cw-text-muted); cursor: pointer; user-select: none;',
                    'title': '实时外网/接口上下行速率与累计流量（点击查看明细）',
                    'click': function() {
                        const input = document.getElementById('chat-input');
                        if (input) {
                            input.value = '查看当前网络接口的实时上下行流速和流量统计';
                            sendMessage();
                        }
                    }
                }, [
                    E('span', {}, '⚡'),
                    E('span', { 'id': 'pill-traffic-text' }, '↓ 0 B/s  ↑ 0 B/s')
                ])
            ]),
            E('div', { 'class': 'cw-telemetry-right', 'style': 'display: flex; align-items: center; gap: 8px;' }, [
                E('button', {
                    'id': 'btn-toggle-metrics',
                    'type': 'button',
                    'class': 'cw-telemetry-toggle-btn',
                    'click': function() {
                        isMetricsExpanded = !isMetricsExpanded;
                        localStorage.setItem('clawwrt_metrics_expanded', isMetricsExpanded ? 'true' : 'false');
                        updateMetricsVisibility();
                    }
                }, isMetricsExpanded ? '收起指标 ▴' : '📊 详细指标 ▾'),
                E('button', {
                    'id': 'btn-refresh-net-compact',
                    'type': 'button',
                    'class': 'cw-telemetry-refresh-btn',
                    'title': '重新测速与刷新遥测',
                    'click': function() { refreshMetrics(true); }
                }, '🔄')
            ])
        ]);

        function updateMetricsVisibility() {
            const btn = document.getElementById('btn-toggle-metrics');
            const mb = (typeof metricsBar !== 'undefined') ? metricsBar : document.getElementById('metrics-bar');
            if (mb) {
                mb.style.display = isMetricsExpanded ? 'grid' : 'none';
            }
            if (btn) {
                btn.textContent = isMetricsExpanded ? '收起指标 ▴' : '📊 详细指标 ▾';
            }
        }

        // Metrics Bar: Collapsible detailed telemetry cards
        const metricsBar = E('div', {
            'id': 'metrics-bar',
            'style': (isMetricsExpanded ? 'display: grid; ' : 'display: none; ') + 'grid-template-columns: minmax(280px, 1.8fr) repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; margin-bottom: 10px;'
        }, [
            // Card 1: Main Internet Status Card (Highlighted, Big Status)
            E('div', {
                'id': 'metric-internet',
                'class': 'metric-tile',
                'style': 'background: var(--cw-bg-card); border: 1px solid var(--cw-border); border-radius: 12px; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; box-shadow: var(--cw-card-shadow); transition: all 0.3s ease;'
            }, [
                E('div', {}, [
                    E('div', { 'style': 'font-size: 12px; color: #64748b; font-weight: 600; margin-bottom: 4px; display: flex; align-items: center; gap: 6px;' }, [
                        E('span', {}, '🌐'),
                        E('span', {}, '外网上网状态 (实时)')
                    ]),
                    E('div', {
                        'id': 'net-status-title',
                        'style': 'font-size: 17px; font-weight: 800; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;'
                    }, [
                        E('span', {
                            'id': 'net-status-dot',
                            'style': 'display: inline-block; width: 12px; height: 12px; border-radius: 50%; background: #94a3b8; transition: all 0.3s;'
                        }),
                        E('span', { 'id': 'net-status-text' }, '正在检测网络连通性...')
                    ]),
                    E('div', {
                        'id': 'net-status-desc',
                        'style': 'font-size: 12px; color: var(--cw-text-muted); margin-top: 4px;'
                    }, '正在通过本地链路探测外网响应与 DNS...')
                ]),
                E('button', {
                    'id': 'btn-refresh-net',
                    'class': 'btn cbi-button',
                    'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 6px 12px; border-radius: 8px; font-size: 12px; cursor: pointer; white-space: nowrap;',
                    'click': function() { refreshMetrics(true); }
                }, '🔄 重新测速')
            ]),
            // Card 2: LAN & Connected Clients
            renderMetricCard('📱 在线终端设备', '检测中...', '网关: 192.168.8.1', 'devices'),
            // Card 3: Router Health & Hardware
            renderMetricCard('🖥️ 路由器硬件与温度', '加载中...', 'CPU: - | 内存: -', 'hardware', function() {
                const input = document.getElementById('chat-input');
                if (input) {
                    input.value = '帮我查看一下当前路由器 CPU 和 5G/2.4G 无线芯片的实时温度与发热状况';
                    sendMessage();
                }
            }),
            // Card 4: Security Audit & Protection Quick Card
            renderMetricCard('🛡️ 安全体检与防护', '点击体检', '检测 WAN 暴露与安全基线', 'security', function() {
                const input = document.getElementById('chat-input');
                if (input) {
                    input.value = '帮我给这台路由器做一个全面的安全体检，排查外网端口暴露和密码安全隐患';
                    sendMessage();
                }
            }),
            // Card 5: Interface Speed & Traffic
            renderMetricCard('⚡ 接口流速与流量', '↓ 0 B/s | ↑ 0 B/s', 'WAN 累计: -', 'traffic', function() {
                const input = document.getElementById('chat-input');
                if (input) {
                    input.value = '查看当前网络接口的实时上下行流速和流量统计';
                    sendMessage();
                }
            })
        ]);

        // Chat Box
        const chatWindow = E('div', {
            'id': 'chat-window',
            'class': 'cw-chat'
        });

        // Categorized Quick Action Cards (Aligned with LuCI Top-Level Menus: 状态 / 系统 / 服务 / 网络 / 流控 / VPN)
        function getQuickCategories(mode) {
            if (mode === "novice") {
                return [
                    {
                        id: "popular",
                        name: "🔥 常用精选",
                        cards: [
                            { label: "⚡ 实时网速与接口流量", query: "查看当前网络接口的实时上下行流速和流量统计" },
                            { label: "📊 我家网络怎么样？", query: "对这台路由器进行健康巡检，用通俗语言汇报网络好不好、运行稳不稳定" },
                            { label: "🩺 网络加速好不好用？", query: "深度检测智能分流 (xDNS) 与网络加速 (xkcptun) 的全链路运行健康度，排查分流与加速是否存在异常，并在界面生成全链路诊断卡片" },
                            { label: "🛡️ 路由器安全体检", query: "帮我给这台路由器做一个全面的安全体检，排查外网端口暴露和密码安全隐患" },
                            { label: "🌡️ 芯片发热与温度", query: "帮我查看一下当前路由器 CPU 和 5G/2.4G 无线芯片的实时温度与发热状况" },
                            { label: "📶 Wi-Fi 信号好不好？", query: "帮我全面体检家里 2.4G 和 5G Wi-Fi 信号，看看穿墙好不好，有没有受到邻居干扰" },
                            { label: "📱 查查谁在连路由器", query: "当前局域网连接了哪些手机、电脑或电视？用通俗列表告诉我" },
                            { label: "🚀 看看谁在占网速", query: "帮我看看当前哪台设备下载占网速最厉害，并告诉我怎么限速" }
                        ]
                    },
                    {
                        id: "status",
                        name: "📊 状态",
                        cards: [
                            { label: "⚡ 实时网速与接口流量", query: "查看当前网络接口的实时上下行流速和流量统计" },
                            { label: "📊 路由器综合健康巡检", query: "对这台路由器进行健康巡检，用通俗语言汇报网络好不好、运行稳不稳定" },
                            { label: "🌐 测一下能不能上网", query: "帮我全面测试路由器当前能否正常上网，延迟高不高、看视频卡不卡" },
                            { label: "🌡️ CPU 与无线芯片温度", query: "帮我查看一下当前路由器 CPU 和 5G/2.4G 无线芯片的实时温度与发热状况" },
                            { label: "📱 在线设备列表", query: "当前局域网连接了哪些手机、电脑或电视？用通俗列表告诉我" },
                            { label: "🔍 周边 Wi-Fi 信道避堵", query: "扫描周边邻居的 Wi-Fi 信道占用情况，帮我推荐最干净不卡顿的无线信道" },
                            { label: "🛠️ 为什么网页打不开？", query: "如果遇到部分网页打不开或网络卡顿，请帮我排查原因并给出简单的排查解决建议" }
                        ]
                    },
                    {
                        id: "system",
                        name: "⚙️ 系统",
                        cards: [
                            { label: "🛡️ 全方位安全体检", query: "帮我给这台路由器做一个全面的安全体检，排查外网端口暴露和密码安全隐患" },
                            { label: "🔒 外网管理端口开关", query: "查看当前路由器 WAN 口管理端口（SSH 22、HTTP 80、HTTPS 443）的开关状态，我想管理外网访问权限" },
                            { label: "🚫 一键关闭所有外网端口", query: "为了安全，帮我把外网暴露的 SSH、HTTP、HTTPS 管理端口全部关闭" },
                            { label: "🛡️ 检查后台 Root 密码", query: "帮我检查当前路由器的超级管理员 Root 密码设置是否安全" },
                            { label: "🔑 查看免密授权命令", query: "查看路由器专属的 SSH 免密公钥与一键授权命令，教我怎么在 VPS 终端完成授权" },
                            { label: "🖥️ 纳管远程 VPS 服务器", query: "查看已纳管的远程免密服务器（VPS）列表与连通性状态，并指导我如何添加新的 VPS" },
                            { label: "📦 搜索/安装插件 (apk)", query: "帮我检查路由器剩余存储空间，并列出当前已安装的 LuCI 插件，指导我如何用 apk 安装新插件（如 ttyd 网页终端）" },
                            { label: "🛍️ OpenWrt 支持的所有应用", query: "查看当前 OpenWrt 社区支持的所有 LuCI 应用插件列表，并给出每个应用的功能简介" },
                            { label: "🔄 更新 apk 软件源索引", query: "帮我准备执行 apk update 更新路由器软件源索引" }
                        ]
                    },
                    {
                        id: "services",
                        name: "🧩 服务",
                        cards: [
                            { label: "🩺 检查网络加速与分流", query: "深度检测智能分流 (xDNS) 与网络加速 (xkcptun) 的全链路运行健康度，排查分流与加速是否存在异常，并在界面生成全链路诊断卡片" },
                            { label: "🛠️ 一键自愈加速链路", query: "网络加速好像不太灵，帮我一键自愈并重建网络加速链路" },
                            { label: "🔀 卡顿换个端口优化", query: "网络加速遇到轻微丢包或限速，帮我执行 UDP 端口跳跃优化换个新端口" },
                            { label: "🚀 教我配置加速与 VPS", query: "我想配置上网加速和智能分流，请一步步教我怎么配置，包括如何授权我的 VPS 服务器并一键部署" },
                            { label: "🔀 配置智能分流", query: "我想配置并开启智能分流 (xdns)，请帮我检查加速通道并引导配置智能分流域名" },
                            { label: "➕ 添加加速网站 (Claude/GitHub)", query: "帮我把常用网站（如 claude.ai 和 github.com）添加到智能分流加速列表中" },
                            { label: "🌍 检查内网穿透状态", query: "我想在外网也能安全访问这台路由器，帮我看看远程内网穿透状态" },
                            { label: "🛑 停用内网穿透服务", query: "帮我停掉内网穿透服务，关闭外网穿透连接" },
                            { label: "🚀 启动内网穿透服务", query: "帮我启动内网穿透服务，恢复远程访问" },
                            { label: "🔐 开启门户认证上网", query: "我想开启门户认证（wifidogx）功能，请引导我完成配置" },
                            { label: "🛑 关闭门户认证", query: "帮我关闭门户认证（wifidogx）功能" },
                            { label: "🛡️ 门户认证与白名单", query: "查看当前门户认证 wifidogx 的运行状态、云端连接、在线用户及免认证 MAC 白名单" }
                        ]
                    },
                    {
                        id: "network",
                        name: "🌐 网络",
                        cards: [
                            { label: "🌐 查看接口/VLAN/DHCP/转发", query: "查看当前路由器所有网络接口 IP、DSA VLAN 划分、DHCP 静态绑定、端口转发规则和路由表" },
                            { label: "🏷️ 创建隔离 VLAN (如 VLAN 10)", query: "帮我在 lan3 端口创建一个独立的隔离 VLAN 10（网段 192.168.10.1/24，开启 DHCP，仅允许上网与主网隔离）" },
                            { label: "📌 给设备绑定固定内网 IP", query: "查看当前 DHCP 在线租约列表，我想给指定设备绑定一个固定不变的内网 IP（DHCP 静态分配）" },
                            { label: "🔀 添加端口转发映射", query: "帮我新增一条防火墙端口转发规则，把外网端口映射到内网设备" },
                            { label: "📶 为什么 5G 穿墙变弱？", query: "帮我排查 5G 信号穿墙弱或搜不到的原因，并帮我优化调优" },
                            { label: "🔄 开启全屋无缝漫游", query: "我想在家里走动时 Wi-Fi 不卡不断网，帮我开启 802.11k/v/r 快速漫游" },
                            { label: "🕸️ 全屋一键 Mesh 组网", query: "我想把这台路由器作为主路由组建全屋 Mesh 网络，请帮我开启" },
                            { label: "➕ 扫描并配对子路由", query: "我想给这台主路由添加一台新的子路由器扩展信号，请帮我扫描并配对" },
                            { label: "🔑 查看或修改 WiFi 密码", query: "查看当前路由器的 WiFi 名称与密码配置" }
                        ]
                    },
                    {
                        id: "qos",
                        name: "🚀 流控",
                        cards: [
                            { label: "📊 谁在占用宽带网速？", query: "查看当前局域网各终端设备的实时上下行网速与智能流控限速状态" },
                            { label: "🛑 给高占用设备限速", query: "帮我把当前占用带宽的主机设置智能限速" },
                            { label: "📱 看看大家都在用什么应用", query: "查看当前路由器各 L7 应用协议的实时流速排行榜（如 SSH、HTTP、WebRTC、微信等）以及访问最多的域名 Top 10" },
                            { label: "🚀 开启千兆极速直通", query: "帮我开启路由器的硬件加速功能，降低发热并让千兆宽带跑满" },
                            { label: "🛑 关闭硬件加速", query: "帮我关闭硬件加速功能，让所有流量走标准协议栈与 eBPF 处理" }
                        ]
                    },
                    {
                        id: "vpn",
                        name: "🔐 VPN",
                        cards: [
                            { label: "🔐 查看 IPsec VPN 状态", query: "查看 StrongSwan IPsec VPN 的配置与对端网关" },
                            { label: "🛡️ 查看 WireGuard 隧道流量", query: "查看当前网络接口的实时上下行流速和流量统计，重点关注 wg0/wg1 等 VPN 隧道状态" }
                        ]
                    }
                ];
            } else {
                return [
                    {
                        id: "popular",
                        name: "🔥 专家精选",
                        cards: [
                            { label: "⚡ 接口流速与流量遥测", query: "查看当前网络接口的实时上下行流速和流量统计" },
                            { label: "🩺 xDNS+xkcptun 全链路体检", query: "深度检测智能分流 (xDNS) 与网络加速 (xkcptun) 的全链路运行健康度，排查分流与加速是否存在异常，并在界面生成全链路诊断卡片" },
                            { label: "🛡️ 路由器安全基线体检", query: "对路由器进行全方位安全体检，检查 WAN 口管理面暴露、SSH 凭据策略、HTTPS 加密与系统隔离" },
                            { label: "🌡️ CPU与双频射频硬件温度", query: "查看当前路由器 CPU 核心及 2.4G/5G 射频前端 (MT7976) 硬件温度与散热状态" },
                            { label: "⚡ PPE 硬件加速与内核流表", query: "查看当前路由器的硬件加速（MediaTek PPE 硬件流量分流）运行状态与硬件流表" },
                            { label: "📊 L7 DPI 协议流速 Top 10", query: "查看当前路由器各 L7 应用协议的实时流速排行榜（如 SSH、HTTP、WebRTC、微信等）以及访问最多的域名 Top 10" },
                            { label: "🔍 穿透套接字 ESTABLISHED 检测", query: "帮我深度检测内网穿透当前是否正常运行，检查 xfrpc 是否已经真正连上了远端 frps 服务端，查看连接套接字、日志与公网访问链接" },
                            { label: "📡 2.4G/5G 射频与 DFS 体检", query: "帮我全面体检 2.4G 和 5G 无线信号与射频配置，排查是否存在 Country 00 功率锁死、DFS 雷达信道冲突、频宽错配与信道干扰，并给出满血调优建议" }
                        ]
                    },
                    {
                        id: "status",
                        name: "📊 状态",
                        cards: [
                            { label: "⚡ 接口流速与流量遥测", query: "查看当前网络接口的实时上下行流速和流量统计" },
                            { label: "🌡️ CPU与双频射频硬件温度", query: "查看当前路由器 CPU 核心及 2.4G/5G 射频前端 (MT7976) 硬件温度与散热状态" },
                            { label: "📊 系统摘要与健康状态", query: "查看当前路由器的系统运行摘要、CPU 负载、内存占用与在线客户端概况" },
                            { label: "🔍 周边 Wi-Fi 信道扫描", query: "扫描周边邻居的 Wi-Fi 信道占用情况，分析 2.4G 和 5G 干扰程度，并为我推荐最干净的黄金信道" },
                            { label: "🌐 外网连通性与延迟测试", query: "帮我全面测试路由器当前能否正常上网，检查网关连通性、DNS 解析与往返延迟" }
                        ]
                    },
                    {
                        id: "system",
                        name: "⚙️ 系统",
                        cards: [
                            { label: "🛡️ 路由器安全基线体检", query: "对路由器进行全方位安全体检，检查 WAN 口管理面暴露、SSH 凭据策略、HTTPS 加密与系统隔离" },
                            { label: "🔒 WAN 远程管理端口开关", query: "查看当前 WAN 侧远程管理端口（SSH 22、HTTP 80、HTTPS 443）放行状态并进行开关控制" },
                            { label: "🚫 关闭所有 WAN 管理端口", query: "帮我把 WAN 口放行的 SSH 22、HTTP 80、HTTPS 443 远程管理端口全部关闭，保持外网零暴露" },
                            { label: "🔑 SSH 认证策略加固排查", query: "检查当前 SSH Dropbear 认证策略，排查是否允许密码登录，并给出仅限密钥认证的加固方案" },
                            { label: "🔐 Web 强制 HTTPS 审计", query: "检查当前 Web 控制台 uhttpd 传输安全策略，排查是否开启了强制 HTTPS 重定向" },
                            { label: "🛡️ ujail 沙箱隔离审计", query: "审计当前系统核心守护进程 (dnsmasq, hostapd, ntpd) 的 ujail 沙箱隔离与 Linux 权能约束状态" },
                            { label: "🔑 查看 Ed25519 免密公钥", query: "查看路由器专属的 Ed25519 SSH 免密公钥与一键授权命令，指导我如何配置 VPS 免密访问" },
                            { label: "🖥️ 纳管远程免密 VPS", query: "查看已纳管的远程免密服务器（VPS）列表与连通性状态，并指导我如何添加新的 VPS" },
                            { label: "📦 apk 插件查询与安装", query: "使用 apk 查询当前已安装的 LuCI 插件与剩余 Flash 存储空间，并指导我安装常用工具（如 luci-app-ttyd、htop）" },
                            { label: "🛍️ OpenWrt 支持的所有应用", query: "查看当前 OpenWrt 社区支持的所有 LuCI 应用插件列表（含每个应用的功能简介和安装状态）" },
                            { label: "🔄 更新 apk 软件源索引", query: "帮我准备执行 apk update 更新路由器软件源索引" }
                        ]
                    },
                    {
                        id: "services",
                        name: "🧩 服务",
                        cards: [
                            { label: "🩺 xDNS+xkcptun 全链路体检", query: "深度检测智能分流 (xDNS) 与网络加速 (xkcptun) 的全链路运行健康度，排查分流与加速是否存在异常，并在界面生成全链路诊断卡片" },
                            { label: "🛠️ 一键自愈加速链路", query: "帮我一键自愈并重建智能分流与网络加速链路，清理陈旧 BPF Map 并重启加速服务" },
                            { label: "🔀 UDP 端口跳跃优化", query: "当前网络加速疑似遭遇运营商单端口 QoS 限速或 UDP 异常丢包，请帮我执行 UDP 端口跳跃，切换一个全新的通信端口优化链路" },
                            { label: "🚀 部署 VPS xkcptun 服务端", query: "我想在我的远程 Linux VPS 上通过官方 deb 包自动安装并部署 xkcptun 加速服务端，并建立网络加速" },
                            { label: "🔀 配置智能分流 (xDNS)", query: "我想配置并开启智能分流 (xdns)，请帮我检查 xkcptun 隧道状态并引导配置 xdns 与分流域名" },
                            { label: "⚡ xkcptun 隧道详情", query: "查看网络加速 xkcptun 当前连接的加速节点、模式、往返延迟以及所有活跃加速隧道与连接" },
                            { label: "🔀 xDNS 分流域名与统计", query: "查看智能分流 xdns 的运行状态、eBPF 拦截统计、动态劫持 IP 以及当前分流加速的域名列表" },
                            { label: "➕ 分流添加域名", query: "帮我把 claude.ai 添加到智能分流加速域名名单中" },
                            { label: "🔄 刷新分流缓存并重载", query: "帮我清空内核 eBPF 动态分流 IP 缓存并重新加载分流域名规则" },
                            { label: "🔍 透明代理活跃会话", query: "查看当前智能分流透明代理重定向的所有活跃 TCP 会话跟踪" },
                            { label: "🔍 穿透套接字检测 (xfrpc)", query: "帮我深度检测内网穿透当前是否正常运行，检查 xfrpc 是否已经真正连上了远端 frps 服务端，查看连接套接字、日志与公网访问链接" },
                            { label: "🌐 VPS 一键部署 frps 穿透", query: "我想把这台路由器穿透到我自己的 VPS 上，请帮我通过 SSH 免密方式在 VPS 上自动部署服务端并连通" },
                            { label: "📋 穿透映射规则清单", query: "查看当前配置的所有内网穿透映射规则及对应的公网访问链接" },
                            { label: "➕ 新建内网穿透映射", query: "帮我新增一条内网穿透映射规则，将本地 80 端口映射到公网" },
                            { label: "🔐 开启门户认证上网", query: "我想开启门户认证（wifidogx）功能，请引导我完成配置" },
                            { label: "🛑 关闭门户认证", query: "帮我关闭门户认证（wifidogx）功能" },
                            { label: "🛡️ 门户认证与白名单", query: "查看当前门户认证 wifidogx 的运行状态、云端连接、在线用户及免认证 MAC 白名单" }
                        ]
                    },
                    {
                        id: "network",
                        name: "🌐 网络",
                        cards: [
                            { label: "🌐 接口/VLAN/DHCP/路由全景", query: "查看当前路由器所有网络接口 IP、DSA VLAN 划分、DHCP 静态绑定、端口转发规则和路由表" },
                            { label: "🏷️ 创建 DSA VLAN (bridge-vlan)", query: "帮我在 br-lan 上创建 VLAN 10（绑定 lan3:u，网关 192.168.10.1/24，开启 DHCP，策略设为 isolated 隔离）" },
                            { label: "📌 DHCP 静态 IP 绑定", query: "查看当前 DHCP 在线租约列表，并准备为指定 MAC 绑定固定内网 IP" },
                            { label: "🔀 防火墙端口转发 (DNAT)", query: "帮我新增一条防火墙端口转发规则，将 WAN 端口映射到内网主机" },
                            { label: "📡 2.4G/5G 射频与 DFS 体检", query: "帮我全面体检 2.4G 和 5G 无线信号与射频配置，排查是否存在 Country 00 功率锁死、DFS 雷达信道冲突、频宽错配与信道干扰，并给出满血调优建议" },
                            { label: "🔄 802.11k/v/r 与 usteer", query: "查看当前 Wi-Fi 802.11k/v/r 无缝漫游配置，帮我开启满血 15ms 快速漫游与 usteer 调度，解决房间走动断网与丢包" },
                            { label: "🕸️ 802.11s Mesh 拓扑与路由", query: "查看当前路由器的 802.11s 无线 Mesh 骨干网运行状态、回程信道、HWMP 路由跳数及已纳管的所有子节点在线状态" },
                            { label: "🚀 一键创建 Mesh 主路由", query: "我想将这台路由器配置为全屋 802.11s Mesh 组网的 Master 主路由网关，回程信道设为 44，Mesh ID 设为 chawrt_mesh_5g，请帮我生成 Mesh 启用配置卡片" },
                            { label: "➕ 添加配对 Mesh 子节点", query: "我想给这台 Master 主机添加并配对一台新的子路由器作为 Mesh Node 分身节点，请帮我扫描局域网待配对设备并准备一键配对" },
                            { label: "🔑 查看或修改 WiFi 密码", query: "查看当前路由器的 WiFi 名称与密码配置" },
                            { label: "🌐 DNS 防重绑定审计", query: "审计当前 dnsmasq 的 RFC1918 局部私网地址防重绑定保护机制与安全状态" }
                        ]
                    },
                    {
                        id: "qos",
                        name: "🚀 流控",
                        cards: [
                            { label: "⚡ PPE 硬件加速与流表", query: "查看当前路由器的硬件加速（MediaTek PPE 硬件流量分流）运行状态与硬件流表" },
                            { label: "🚀 开启硬件加速", query: "帮我开启路由器的硬件加速功能，提升千兆转发吞吐并降低 CPU 占用" },
                            { label: "🛑 关闭硬件加速", query: "帮我关闭硬件加速功能，让所有流量走标准协议栈与 eBPF 处理" },
                            { label: "📊 L7 DPI 协议流速 Top 10", query: "查看当前路由器各 L7 应用协议的实时流速排行榜（如 SSH、HTTP、WebRTC、微信等）以及访问最多的域名 Top 10" },
                            { label: "🚀 eBPF 设备流量与限速", query: "查看当前局域网各终端设备的实时上下行网速与智能流控限速状态" },
                            { label: "🛑 设备智能限速", query: "帮我把当前占用带宽的主机设置智能限速" }
                        ]
                    },
                    {
                        id: "vpn",
                        name: "🔐 VPN",
                        cards: [
                            { label: "🔐 StrongSwan IPsec 状态", query: "查看 StrongSwan IPsec VPN 的配置与对端网关" },
                            { label: "🛡️ WireGuard 隧道状态", query: "查看当前网络接口的实时上下行流速和流量统计，重点关注 wg0/wg1 等 VPN 隧道状态" }
                        ]
                    }
                ];
            }
        }

        let currentCategory = localStorage.getItem('clawwrt_quick_category') || 'popular';
        let isChipsCollapsed = localStorage.getItem('clawwrt_quick_collapsed') !== 'expanded';

        const categoryTabsContainer = E('div', {
            'class': 'quick-cat-tabs-bar',
            'style': 'display: flex; gap: 6px; align-items: center; overflow-x: auto; -webkit-overflow-scrolling: touch; padding: 2px 0; min-width: 0; flex: 1;'
        });

        const chipsDeck = E('div', {
            'id': 'quick-chips-deck',
            'style': 'display: flex; flex-wrap: wrap; gap: 8px;'
        });

        const toggleBtn = E('button', {
            'class': 'quick-toggle-btn',
            'type': 'button',
            'style': 'background: transparent; border: none; color: var(--cw-text-muted); font-size: 11px; cursor: pointer; padding: 3px 6px; border-radius: 4px; white-space: nowrap; user-select: none;',
            'click': function(e) {
                e.stopPropagation();
                isChipsCollapsed = !isChipsCollapsed;
                localStorage.setItem('clawwrt_quick_collapsed', isChipsCollapsed ? 'collapsed' : 'expanded');
                updateChipsVisibility();
            }
        });

        // Quick action chips container (Collapsible drawer above input)
        const quickChips = E('div', {
            'id': 'quick-chips',
            'class': 'cw-quick-drawer',
            'style': (isChipsCollapsed ? 'display: none; ' : 'display: flex; ') + 'flex-direction: column; gap: 10px; margin-bottom: 8px; background: var(--cw-bg-card); border: 1px solid var(--cw-border); border-radius: 14px; padding: 12px 14px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); max-width: 100%; min-width: 0; box-sizing: border-box;'
        }, [
            E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; gap: 8px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                categoryTabsContainer,
                toggleBtn
            ]),
            chipsDeck
        ]);

        function updateChipsVisibility() {
            const togglePills = document.querySelectorAll('.cw-chips-toggle-pill');
            const qc = (typeof quickChips !== 'undefined') ? quickChips : document.getElementById('quick-chips');
            const cd = (typeof chipsDeck !== 'undefined') ? chipsDeck : document.getElementById('quick-chips-deck');
            if (isChipsCollapsed) {
                if (qc) qc.style.display = 'none';
                if (cd) cd.style.display = 'none';
                if (toggleBtn) {
                    toggleBtn.textContent = '展开卡片 ▾';
                    toggleBtn.title = '展开快捷指令卡片';
                }
                togglePills.forEach(p => { p.innerHTML = '✨ 快捷指令 ▾'; p.classList.remove('active'); });
            } else {
                if (qc) qc.style.display = 'flex';
                if (cd) cd.style.display = 'flex';
                if (toggleBtn) {
                    toggleBtn.textContent = '收起卡片 ▴';
                    toggleBtn.title = '折叠快捷指令卡片';
                }
                togglePills.forEach(p => { p.innerHTML = '✨ 收起指令 ▴'; p.classList.add('active'); });
            }
        }

        function renderCategoryDeck(catId, forceExpand) {
            currentCategory = catId;
            localStorage.setItem('clawwrt_quick_category', catId);

            const tabs = categoryTabsContainer.querySelectorAll('.quick-cat-tab');
            tabs.forEach(tab => {
                if (tab.getAttribute('data-cat-id') === catId) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            while (chipsDeck.firstChild) {
                chipsDeck.removeChild(chipsDeck.firstChild);
            }

            const categories = getQuickCategories(userMode);
            const cat = categories.find(c => c.id === catId) || categories[0];
            if (cat && cat.cards) {
                cat.cards.forEach(card => {
                    chipsDeck.appendChild(renderChip(card.label, card.query));
                });
            }

            if (forceExpand && isChipsCollapsed) {
                isChipsCollapsed = false;
                localStorage.setItem('clawwrt_quick_collapsed', 'expanded');
                updateChipsVisibility();
            }
        }

        function rebuildCategoryTabs() {
            while (categoryTabsContainer.firstChild) {
                categoryTabsContainer.removeChild(categoryTabsContainer.firstChild);
            }
            const categories = getQuickCategories(userMode);
            if (!categories.some(c => c.id === currentCategory)) {
                currentCategory = categories[0].id;
            }
            categories.forEach(cat => {
                const countBadge = E('span', {
                    'class': 'quick-cat-count'
                }, String((cat.cards && cat.cards.length) || 0));
                const tabBtn = E('button', {
                    'class': 'quick-cat-tab' + (cat.id === currentCategory ? ' active' : ''),
                    'type': 'button',
                    'data-cat-id': cat.id,
                    'click': function(e) {
                        e.preventDefault();
                        renderCategoryDeck(cat.id, true);
                    }
                }, [cat.name, countBadge]);
                categoryTabsContainer.appendChild(tabBtn);
            });
            renderCategoryDeck(currentCategory, false);
        }

        function updateAiStatusBadge() {
            const statusText = document.getElementById('ai-status-text');
            const statusPill = document.getElementById('ai-status-pill');
            if (statusText) {
                const modeLabel = (userMode === 'expert') ? '⚡专家模式' : '🌿小白模式';
                statusText.innerText = `本地就绪 · ${modeLabel} (${aiConfig.model || 'Flash'})`;
            }
            if (statusPill) {
                statusPill.style.background = (userMode === 'expert') ? '#0284c7' : '#10b981';
            }
        }

        function setUserMode(newMode, silent, skipUbus) {
            const targetMode = (newMode === 'expert') ? 'expert' : 'novice';
            if (targetMode === userMode && !silent) {
                return;
            }
            const modeChanged = (targetMode !== userMode);
            userMode = targetMode;
            try { localStorage.setItem('clawwrt_user_mode', userMode); } catch (e) {}

            if (!skipUbus && modeChanged) {
                callSetAiMode(userMode).catch(() => {});
            }

            const btnNovice = document.getElementById('mode-btn-novice');
            const btnExpert = document.getElementById('mode-btn-expert');
            if (btnNovice && btnExpert) {
                btnNovice.classList.toggle('active', userMode === 'novice');
                btnExpert.classList.toggle('active', userMode === 'expert');
                if (userMode === 'novice') {
                    btnNovice.style.background = '#10b981';
                    btnNovice.style.color = '#fff';
                    btnNovice.style.fontWeight = '700';
                    btnExpert.style.background = 'transparent';
                    btnExpert.style.color = 'var(--cw-text-muted)';
                    btnExpert.style.fontWeight = 'normal';
                } else {
                    btnExpert.style.background = '#0284c7';
                    btnExpert.style.color = '#fff';
                    btnExpert.style.fontWeight = '700';
                    btnNovice.style.background = 'transparent';
                    btnNovice.style.color = 'var(--cw-text-muted)';
                    btnNovice.style.fontWeight = 'normal';
                }
            }

            updateAiStatusBadge();

            rebuildCategoryTabs();

            if (messages.length > 0 && messages[0].role === 'system') {
                messages[0].content = getSystemPrompt(userMode);
            }

            if (!silent) {
                const switchNotice = (userMode === 'novice')
                    ? `🌿 **已为您切换至「小白模式」**\n\n已开启通俗大白话解说。接下来的排查与指导小茶助手将尽量少用生涩的计算机黑话，多用生活化比喻并给出最省心的一键自愈建议！`
                    : `⚡ **已为您切换至「专家模式」**\n\n已开启硬核 Linux 内核级指标与遥测数据输出。接下来的诊断小茶助手将为您深度剖析 L2-L7 协议流速、eBPF/TC 挂载链路、KCP 隧道拓扑与毫秒级延迟！`;
                appendMessage('assistant', switchNotice, true);
                messages.push({ role: 'assistant', content: switchNotice });
            }
        }

        rebuildCategoryTabs();
        updateChipsVisibility();

        // Input Area (ChatGPT Style Capsule)
        const inputArea = E('div', {
            'class': 'cw-composer'
        }, [
            quickChips,
            E('div', { 'class': 'cw-composer-box' }, [
                E('div', { 'class': 'cw-composer-row' }, [
                    E('textarea', {
                        'id': 'chat-input',
                        'placeholder': '用自然语言描述你想做的事... (Enter 发送)',
                        'class': 'cw-input',
                        'rows': 1,
                        'input': function(e) {
                            this.style.height = 'auto';
                            this.style.height = Math.min(this.scrollHeight, 140) + 'px';
                        },
                        'keydown': function(e) {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                if (!chatBusy) sendMessage();
                            }
                        }
                    }),
                    E('button', {
                        'id': 'send-btn',
                        'class': 'btn cbi-button cbi-button-apply cw-send',
                        'title': '发送指令 (Enter)',
                        'click': function() {
                            if (chatBusy) stopGeneration();
                            else sendMessage();
                        }
                    }, '发送')
                ]),
                E('div', { 'class': 'cw-composer-footer' }, [
                    E('div', { 'style': 'display: flex; align-items: center; gap: 8px;' }, [
                        E('button', {
                            'id': 'btn-toggle-chips',
                            'type': 'button',
                            'class': 'cw-chips-toggle-pill',
                            'title': '展开/收起常用快捷指令分类卡片',
                            'click': function(e) {
                                e.preventDefault();
                                isChipsCollapsed = !isChipsCollapsed;
                                localStorage.setItem('clawwrt_quick_collapsed', isChipsCollapsed ? 'collapsed' : 'expanded');
                                updateChipsVisibility();
                            }
                        }, isChipsCollapsed ? '✨ 快捷指令 ▾' : '✨ 收起指令 ▴')
                    ]),
                    E('div', { 'class': 'cw-input-hint' }, '回车发送 · Shift+回车换行')
                ])
            ])
        ]);

        
        // Inject Enhanced Markdown CSS
        const mdStyle = E('style', {}, `
            /* Xiaocha Assistant - Adaptive Dark & Light Theme System */
            :root, .cbi-map.clawwrt-container {
                --cw-bg-page: #f8fafc;
                --cw-bg-card: #ffffff;
                --cw-bg-secondary: #f1f5f9;
                --cw-bg-subtle: #f8fafc;
                --cw-bg-chat: #ffffff;
                --cw-bg-ai-msg: #ffffff;
                --cw-text-main: #0f172a;
                --cw-text-muted: #64748b;
                --cw-text-sub: #475569;
                --cw-border: #e2e8f0;
                --cw-border-strong: #cbd5e1;
                --cw-input-bg: #ffffff;
                --cw-input-text: #0f172a;
                --cw-chip-bg: #eff6ff;
                --cw-chip-text: #1d4ed8;
                --cw-chip-border: #bfdbfe;
                --cw-chip-hover-bg: #dbeafe;
                --cw-code-bg: #1e293b;
                --cw-code-text: #f8fafc;
                --cw-inline-code-bg: rgba(15, 23, 42, 0.08);
                --cw-inline-code-text: #0f172a;
                --cw-table-bg: #ffffff;
                --cw-table-th-bg: #f1f5f9;
                --cw-table-tr-alt: #f8fafc;
                --cw-table-tr-hover: #eff6ff;
                --cw-blockquote-bg: #eff6ff;
                --cw-blockquote-text: #1e40af;
                --cw-blockquote-border: #3b82f6;
                --cw-card-shadow: 0 2px 6px rgba(0,0,0,0.03);
                --cw-header-bg: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
                --cw-modal-bg: #ffffff;
                --cw-modal-text: #0f172a;
            }

            @media (prefers-color-scheme: dark) {
                :root, .cbi-map.clawwrt-container {
                    --cw-bg-page: #1e1e1e;
                    --cw-bg-card: #252526;
                    --cw-bg-secondary: #2d2d30;
                    --cw-bg-subtle: #1e1e1e;
                    --cw-bg-chat: #1e1e1e;
                    --cw-bg-ai-msg: #252526;
                    --cw-text-main: #cccccc;
                    --cw-text-muted: #94a3b8;
                    --cw-text-sub: #cbd5e1;
                    --cw-border: #3c3c3c;
                    --cw-border-strong: #4a4a4f;
                    --cw-input-bg: #1e1e1e;
                    --cw-input-text: #cccccc;
                    --cw-chip-bg: #2d2d30;
                    --cw-chip-text: #93c5fd;
                    --cw-chip-border: #3c3c3c;
                    --cw-chip-hover-bg: #3b4252;
                    --cw-code-bg: #18181b;
                    --cw-code-text: #38bdf8;
                    --cw-inline-code-bg: rgba(255, 255, 255, 0.12);
                    --cw-inline-code-text: #38bdf8;
                    --cw-table-bg: #252526;
                    --cw-table-th-bg: #2d2d30;
                    --cw-table-tr-alt: #1e1e1e;
                    --cw-table-tr-hover: #333338;
                    --cw-blockquote-bg: rgba(59, 130, 246, 0.15);
                    --cw-blockquote-text: #93c5fd;
                    --cw-blockquote-border: #3b82f6;
                    --cw-card-shadow: 0 4px 12px rgba(0,0,0,0.3);
                    --cw-header-bg: linear-gradient(135deg, #18181b 0%, #09090b 100%);
                    --cw-modal-bg: #252526;
                    --cw-modal-text: #cccccc;
                }
            }

            body.dark, html[data-theme="dark"], .clawwrt-dark, [data-theme="dark"] .cbi-map.clawwrt-container, body.dark .cbi-map.clawwrt-container {
                --cw-bg-page: #1e1e1e;
                --cw-bg-card: #252526;
                --cw-bg-secondary: #2d2d30;
                --cw-bg-subtle: #1e1e1e;
                --cw-bg-chat: #1e1e1e;
                --cw-bg-ai-msg: #252526;
                --cw-text-main: #cccccc;
                --cw-text-muted: #94a3b8;
                --cw-text-sub: #cbd5e1;
                --cw-border: #3c3c3c;
                --cw-border-strong: #4a4a4f;
                --cw-input-bg: #1e1e1e;
                --cw-input-text: #cccccc;
                --cw-chip-bg: #2d2d30;
                --cw-chip-text: #93c5fd;
                --cw-chip-border: #3c3c3c;
                --cw-chip-hover-bg: #3b4252;
                --cw-code-bg: #18181b;
                --cw-code-text: #38bdf8;
                --cw-inline-code-bg: rgba(255, 255, 255, 0.12);
                --cw-inline-code-text: #38bdf8;
                --cw-table-bg: #252526;
                --cw-table-th-bg: #2d2d30;
                --cw-table-tr-alt: #1e1e1e;
                --cw-table-tr-hover: #333338;
                --cw-blockquote-bg: rgba(59, 130, 246, 0.15);
                --cw-blockquote-text: #93c5fd;
                --cw-blockquote-border: #3b82f6;
                --cw-card-shadow: 0 4px 12px rgba(0,0,0,0.3);
                --cw-header-bg: linear-gradient(135deg, #18181b 0%, #09090b 100%);
                --cw-modal-bg: #252526;
                --cw-modal-text: #cccccc;
            }

            .chat-bubble { max-width: 82%; min-width: 0; padding: 12px 16px; border-radius: 12px; font-size: 14px; line-height: 1.6; word-break: break-word; overflow-wrap: anywhere; box-sizing: border-box; }
            .cw-msg-col { max-width: 82%; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
            .cw-msg-col .chat-bubble { max-width: 100%; }
            .chat-bubble.assistant-bubble { background: var(--cw-bg-ai-msg); color: var(--cw-text-main); border: 1px solid var(--cw-border); border-top-left-radius: 2px; box-shadow: var(--cw-card-shadow); }
            .chat-bubble.user-bubble { background: #2563eb; color: #ffffff; border-top-right-radius: 2px; box-shadow: 0 2px 6px rgba(37,99,235,0.2); }
            .chat-bubble.user-bubble * { color: #ffffff !important; }
            
            /* Table Styling */
            .cw-table-wrap { width: 100%; overflow-x: auto; -webkit-overflow-scrolling: touch; margin: 12px 0; border-radius: 8px; }
            .cw-table-wrap > table { margin: 0; }
            .chat-bubble table { width: 100%; border-collapse: collapse; margin: 12px 0; font-size: 13px; background: var(--cw-table-bg); border: 1px solid var(--cw-border); border-radius: 8px; overflow: hidden; box-shadow: var(--cw-card-shadow); }
            .chat-bubble th { background: var(--cw-table-th-bg); color: var(--cw-text-main); font-weight: 700; text-align: left; padding: 10px 14px; border-bottom: 2px solid var(--cw-border); border-right: 1px solid var(--cw-border); }
            .chat-bubble th:last-child { border-right: none; }
            .chat-bubble td { padding: 9px 14px; border-bottom: 1px solid var(--cw-border); border-right: 1px solid var(--cw-border); color: var(--cw-text-main); }
            .chat-bubble td:last-child { border-right: none; }
            .chat-bubble tr:last-child td { border-bottom: none; }
            .chat-bubble tr:nth-child(even) td { background: var(--cw-table-tr-alt); }
            .chat-bubble tr:hover td { background: var(--cw-table-tr-hover); }
            
            /* Code & Block */
            .chat-bubble pre { background: var(--cw-code-bg); color: var(--cw-code-text); padding: 12px 16px; border-radius: 8px; overflow-x: auto; margin: 10px 0; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 12.5px; line-height: 1.5; border: 1px solid var(--cw-border); }
            .chat-bubble code { background: var(--cw-inline-code-bg); color: var(--cw-inline-code-text); padding: 2px 6px; border-radius: 4px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace; font-size: 88%; }
            .chat-bubble pre code { background: transparent; color: inherit; padding: 0; font-size: inherit; }
            
            /* Lists & Typography */
            .chat-bubble ul, .chat-bubble ol { margin: 8px 0; padding-left: 22px; }
            .chat-bubble li { margin: 4px 0; }
            .chat-bubble blockquote { border-left: 4px solid var(--cw-blockquote-border); margin: 10px 0; padding: 8px 14px; background: var(--cw-blockquote-bg); color: var(--cw-blockquote-text); border-radius: 0 8px 8px 0; }
            .chat-bubble h1, .chat-bubble h2, .chat-bubble h3, .chat-bubble h4 { color: var(--cw-text-main); margin: 14px 0 6px 0; font-weight: 700; }
            .chat-bubble h1 { font-size: 17px; border-bottom: 1px solid var(--cw-border); padding-bottom: 4px; }
            .chat-bubble h2 { font-size: 15px; }
            .chat-bubble h3 { font-size: 14px; }
            .chat-bubble p { margin: 6px 0; }
            .chat-bubble p:first-child { margin-top: 0; }
            .chat-bubble p:last-child { margin-bottom: 0; }
            .chat-bubble hr { border: none; border-top: 1px solid var(--cw-border); margin: 12px 0; }
            .chat-bubble a { color: #60a5fa; text-decoration: underline; }

            .quick-cat-tabs-bar::-webkit-scrollbar { height: 3px; }
            .quick-cat-tabs-bar::-webkit-scrollbar-thumb { background: var(--cw-border); border-radius: 3px; }

            .quick-cat-tab {
                background: var(--cw-bg-secondary);
                color: var(--cw-text-sub);
                border: 1px solid var(--cw-border);
                border-radius: 999px;
                padding: 4px 10px;
                font-size: 12px;
                cursor: pointer;
                transition: all 0.18s ease;
                white-space: nowrap;
                user-select: none;
                font-weight: 500;
                line-height: 1.4;
                display: inline-flex;
                align-items: center;
                gap: 5px;
            }
            .quick-cat-count {
                font-size: 10px;
                font-weight: 700;
                padding: 0 5px;
                border-radius: 999px;
                background: rgba(100,116,139,0.14);
                color: var(--cw-text-muted);
                line-height: 1.5;
            }
            .quick-cat-tab:hover {
                color: var(--cw-text-main);
                border-color: #3b82f6;
                background: var(--cw-chip-hover-bg);
            }
            .quick-cat-tab.active {
                background: #2563eb !important;
                border-color: #2563eb !important;
                color: #ffffff !important;
                font-weight: 600;
                box-shadow: 0 2px 8px rgba(37,99,235,0.28);
            }
            .quick-cat-tab.active .quick-cat-count {
                background: rgba(255,255,255,0.22);
                color: #ffffff;
            }
            .quick-toggle-btn:hover {
                color: #3b82f6 !important;
            }

            .quick-chip-item {
                background: var(--cw-chip-bg);
                color: var(--cw-chip-text);
                border: 1px solid var(--cw-chip-border);
                border-radius: 10px;
                padding: 6px 12px;
                font-size: 12px;
                font-weight: 500;
                cursor: pointer;
                transition: all 0.18s ease;
                user-select: none;
                line-height: 1.35;
                box-shadow: 0 1px 2px rgba(0,0,0,0.03);
                max-width: 100%;
                white-space: normal;
                text-align: left;
            }
            .quick-chip-item:hover {
                background: var(--cw-chip-hover-bg) !important;
                border-color: #3b82f6 !important;
                transform: translateY(-1px);
                box-shadow: 0 3px 8px rgba(37,99,235,0.12);
            }

            /* Custom Modal Styles for Dark Mode Compatibility */
            .clawwrt-dark-modal {
                background: var(--cw-modal-bg) !important;
                color: var(--cw-modal-text) !important;
                border: 1px solid var(--cw-border) !important;
            }

            .cw-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                gap: 10px;
                background: var(--cw-bg-card);
                color: var(--cw-text-main);
                border: 1px solid var(--cw-border);
                padding: 10px 14px;
                border-radius: 12px;
                margin-bottom: 8px;
                box-shadow: var(--cw-card-shadow);
            }
            .cw-header-brand { display: flex; align-items: center; gap: 10px; min-width: 0; }
            .cw-logo {
                width: 34px; height: 34px; border-radius: 10px; flex: 0 0 auto;
                display: block; object-fit: cover; background: transparent;
            }
            .cw-title { font-size: 16px; font-weight: 700; letter-spacing: 0; line-height: 1.2; }
            .cw-subtitle { display: flex; align-items: center; gap: 6px; margin-top: 2px; font-size: 11.5px; color: var(--cw-text-muted); }
            .cw-status-dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; background: #10b981; flex: 0 0 auto; }
            .cw-header-actions { display: flex; align-items: center; gap: 8px; flex: 0 0 auto; flex-wrap: wrap; }
            .cw-header-btn {
                background: var(--cw-bg-secondary) !important;
                color: var(--cw-text-main) !important;
                border: 1px solid var(--cw-border) !important;
                padding: 5px 10px !important;
                border-radius: 8px !important;
                font-size: 12px !important;
                cursor: pointer;
            }

            .cw-telemetry-bar {
                display: flex;
                justify-content: space-between;
                align-items: center;
                background: var(--cw-bg-card);
                border: 1px solid var(--cw-border);
                border-radius: 10px;
                padding: 5px 12px;
                margin-bottom: 8px;
                font-size: 12px;
                gap: 8px;
                box-shadow: var(--cw-card-shadow);
                flex-wrap: wrap;
            }
            .cw-telemetry-pill {
                display: inline-flex;
                align-items: center;
                gap: 5px;
                transition: opacity 0.2s;
            }
            .cw-telemetry-pill:hover {
                opacity: 0.8;
            }
            .cw-telemetry-toggle-btn {
                background: var(--cw-bg-secondary) !important;
                color: var(--cw-text-muted) !important;
                border: 1px solid var(--cw-border) !important;
                padding: 3px 8px !important;
                border-radius: 6px !important;
                font-size: 11px !important;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 4px;
                user-select: none;
            }
            .cw-telemetry-toggle-btn:hover {
                color: var(--cw-text-main) !important;
                border-color: #3b82f6 !important;
            }
            .cw-telemetry-refresh-btn {
                background: var(--cw-bg-secondary) !important;
                color: var(--cw-text-muted) !important;
                border: 1px solid var(--cw-border) !important;
                padding: 3px 6px !important;
                border-radius: 6px !important;
                font-size: 11px !important;
                cursor: pointer;
                user-select: none;
            }
            .cw-telemetry-refresh-btn:hover {
                color: var(--cw-text-main) !important;
            }

            .cw-starter-card {
                background: var(--cw-bg-card);
                border: 1px solid var(--cw-border);
                border-radius: 12px;
                padding: 12px 14px;
                cursor: pointer;
                transition: all 0.2s ease;
                display: flex;
                flex-direction: column;
                gap: 4px;
                box-shadow: var(--cw-card-shadow);
            }
            .cw-starter-card:hover {
                transform: translateY(-2px);
                border-color: #3b82f6 !important;
                background: var(--cw-chip-hover-bg) !important;
            }

            .cw-chat {
                background: var(--cw-bg-chat);
                border: 1px solid var(--cw-border);
                border-radius: 16px;
                height: calc(100vh - 215px);
                min-height: 520px;
                overflow-y: auto;
                padding: 18px 22px;
                display: flex;
                flex-direction: column;
                gap: 16px;
                margin-bottom: 8px;
                box-shadow: var(--cw-card-shadow);
            }
            @media (max-height: 800px) {
                .cw-chat {
                    height: calc(100vh - 190px);
                    min-height: 420px;
                }
            }

            .cw-composer {
                background: transparent;
                display: flex;
                flex-direction: column;
                gap: 6px;
                min-width: 0;
                max-width: 100%;
            }
            .cw-composer-box {
                background: var(--cw-bg-card);
                border: 1px solid var(--cw-border);
                border-radius: 16px;
                padding: 8px 14px 6px 14px;
                box-shadow: 0 4px 16px rgba(0,0,0,0.06);
                display: flex;
                flex-direction: column;
                gap: 4px;
                transition: border-color 0.2s, box-shadow 0.2s;
            }
            .cw-composer-box:focus-within {
                border-color: #3b82f6;
                box-shadow: 0 4px 18px rgba(59,130,246,0.15);
            }
            .cw-composer-row {
                display: flex;
                gap: 8px;
                align-items: flex-end;
            }
            .cw-input {
                flex: 1;
                border: none !important;
                background: transparent !important;
                color: var(--cw-input-text);
                resize: none;
                outline: none !important;
                box-shadow: none !important;
                font-size: 14px;
                line-height: 1.5;
                padding: 6px 4px;
                min-height: 38px;
                max-height: 140px;
                font-family: inherit;
                box-sizing: border-box;
            }
            .cw-input::placeholder,
            .cw-input::-webkit-input-placeholder {
                color: var(--cw-text-muted) !important;
                opacity: 0.8 !important;
                font-style: normal;
                font-weight: 400;
            }
            .cw-send {
                padding: 8px 18px !important;
                min-height: 38px;
                font-size: 13.5px !important;
                font-weight: 600 !important;
                border-radius: 10px !important;
                background: #2563eb !important;
                color: #fff !important;
                border: none !important;
                cursor: pointer;
                flex-shrink: 0;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                transition: background 0.2s;
            }
            .cw-send:hover {
                background: #1d4ed8 !important;
            }
            .cw-composer-footer {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding-top: 4px;
                border-top: 1px solid var(--cw-border);
                font-size: 11.5px;
                color: var(--cw-text-muted);
            }
            .cw-chips-toggle-pill {
                background: var(--cw-bg-secondary);
                color: var(--cw-text-muted);
                border: 1px solid var(--cw-border);
                border-radius: 6px;
                padding: 2px 8px;
                font-size: 11px;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 4px;
                user-select: none;
                transition: all 0.2s;
            }
            .cw-chips-toggle-pill:hover, .cw-chips-toggle-pill.active {
                color: #2563eb;
                border-color: #93c5fd;
                background: var(--cw-chip-bg);
            }
            .cw-input-hint {
                font-size: 11.5px;
                color: var(--cw-text-muted);
                opacity: 0.85;
            }
            .quick-cat-tab { border-radius: 999px; padding: 4px 10px; font-size: 12px; }
            #metrics-bar .metric-tile { min-height: 88px; }
            @media (max-width: 720px) {
                .main-right > #maincontent > .container:has(.clawwrt-container) { margin: 0 6px 8px 6px !important; padding: 0 !important; }
                .cbi-map.clawwrt-container { padding: 0 2px; overflow-x: hidden; }
                .cw-header { align-items: stretch; flex-direction: column; padding: 10px 12px; gap: 8px; max-width: 100%; box-sizing: border-box; }
                .cw-header-actions { width: 100%; max-width: 100%; display: flex; flex-wrap: wrap; justify-content: flex-start; gap: 6px; }
                .cw-mode-segmented { flex: 1 1 180px; min-width: 0; max-width: 100%; display: inline-flex; }
                .cw-mode-pill { flex: 1; text-align: center; padding: 5px 6px !important; font-size: 11.5px !important; white-space: nowrap; }
                .cw-header-btn { padding: 5px 9px !important; font-size: 11.5px !important; white-space: nowrap; flex: 0 0 auto; }
                .cw-telemetry-bar { flex-wrap: nowrap; font-size: 11px; padding: 6px 8px; gap: 6px; }
                .cw-telemetry-left { flex-wrap: nowrap !important; overflow-x: auto; -webkit-overflow-scrolling: touch; flex: 1; min-width: 0; gap: 6px !important; scrollbar-width: none; }
                .cw-telemetry-left::-webkit-scrollbar { display: none; }
                .cw-telemetry-sep { display: none !important; }
                .cw-telemetry-pill { flex-shrink: 0; white-space: nowrap; background: var(--cw-bg-secondary); border: 1px solid var(--cw-border); border-radius: 6px; padding: 3px 8px; font-size: 11px; }
                .cw-telemetry-right { flex-shrink: 0; gap: 4px !important; }
                #btn-toggle-metrics { padding: 4px 8px !important; white-space: nowrap; }
                #metrics-bar { grid-template-columns: 1fr !important; gap: 8px !important; }
                #metric-internet { flex-wrap: wrap; gap: 10px; padding: 12px 14px !important; }
                #metrics-bar .metric-tile { min-height: auto; padding: 12px 14px !important; }
                .cw-chat { height: calc(100vh - 245px); height: calc(100dvh - 245px); min-height: 260px; padding: 12px 10px; gap: 12px; border-radius: 12px; }
                .cw-msg-row { gap: 8px !important; }
                .cw-avatar { width: 28px !important; height: 28px !important; font-size: 15px !important; border-radius: 7px !important; }
                .chat-bubble { max-width: calc(100% - 36px) !important; padding: 10px 12px !important; font-size: 14px !important; }
                .cw-msg-col { max-width: calc(100% - 36px) !important; }
                .cw-msg-col .chat-bubble { max-width: 100% !important; }
                .chat-bubble th, .chat-bubble td { padding: 7px 10px; font-size: 12.5px; white-space: nowrap; }
                #cw-starter-grid { grid-template-columns: 1fr !important; gap: 8px !important; }
                .cw-starter-card { padding: 10px 12px; }
                .cw-quick-drawer { padding: 10px !important; max-height: 40vh; overflow-y: auto; touch-action: pan-y; }
                #quick-chips-deck { gap: 10px !important; }
                .quick-chip-item { padding: 9px 12px; font-size: 13px; min-height: 36px; display: inline-flex; align-items: center; touch-action: manipulation; }
                .cw-composer-box { padding: 8px 10px 6px 10px; border-radius: 14px; }
                .cw-input { font-size: 16px !important; min-height: 36px; padding: 6px 2px; }
                .cw-send { padding: 8px 14px !important; min-height: 36px; }
                .cw-input-hint { display: none; }
                .cw-chat input, .cw-chat select, .cw-chat textarea, .modal input, .modal select, .modal textarea { font-size: 16px !important; }
                .cw-grid-2, .cw-grid-4-auto { grid-template-columns: 1fr !important; }
                .cw-grid-4 { grid-template-columns: 1fr 1fr !important; }
            }
            @media (max-width: 480px) {
                .cw-grid-4 { grid-template-columns: 1fr !important; }
            }
        `);
        container.appendChild(mdStyle);

        container.appendChild(header);
        container.appendChild(metricsCompactBar);
        container.appendChild(metricsBar);
        container.appendChild(chatWindow);
        container.appendChild(inputArea);

        // Helper: Metric Card
        function renderMetricCard(title, val1, val2, type, clickFn) {
            const tile = E('div', {
                'class': 'metric-tile metric-tile-sub metric-tile-' + type,
                'style': 'background: var(--cw-bg-card); border: 1px solid var(--cw-border); border-radius: 12px; padding: 14px 18px; box-shadow: var(--cw-card-shadow); display: flex; flex-direction: column; justify-content: center;' + (clickFn ? ' cursor: pointer; transition: all 0.2s;' : ''),
                'title': clickFn ? '点击发起快捷安全体检' : ''
            }, [
                E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); font-weight: 600;' }, title),
                E('div', { 'class': 'metric-val1', 'style': 'font-size: 16px; font-weight: 700; color: var(--cw-text-main); margin: 4px 0;' }, val1),
                E('div', { 'class': 'metric-val2', 'style': 'font-size: 12px; color: var(--cw-text-muted);' }, val2)
            ]);
            if (clickFn) {
                tile.addEventListener('click', clickFn);
                tile.addEventListener('mouseenter', function() {
                    tile.style.transform = 'translateY(-2px)';
                    tile.style.boxShadow = '0 6px 16px rgba(0,0,0,0.1)';
                });
                tile.addEventListener('mouseleave', function() {
                    tile.style.transform = 'none';
                    tile.style.boxShadow = 'var(--cw-card-shadow)';
                });
            }
            return tile;
        }

        // Helper: Chip
        function renderChip(label, query) {
            return E('div', {
                'class': 'quick-chip-item',
                'click': function() {
                    const input = document.getElementById('chat-input');
                    if (input) {
                        input.value = query;
                        input.style.height = 'auto';
                        input.style.height = Math.min(input.scrollHeight, 140) + 'px';
                        // Auto-collapse quick chips to maximize chat space
                        isChipsCollapsed = true;
                        localStorage.setItem('clawwrt_quick_collapsed', 'collapsed');
                        updateChipsVisibility();
                        const isMobileTouch = window.matchMedia && window.matchMedia('(max-width: 720px), (pointer: coarse)').matches;
                        if (isMobileTouch) {
                            // On mobile, pre-fill input instead of auto-sending to prevent accidental taps while scrolling
                            input.focus();
                        } else {
                            sendMessage();
                        }
                    }
                }
            }, label);
        }

        // Chat History Persistence (localStorage)
        let chatHistory = [];
        try {
            const savedHistory = localStorage.getItem('chawrt_chat_history');
            if (savedHistory) {
                chatHistory = JSON.parse(savedHistory) || [];
            }
        } catch (e) {
            chatHistory = [];
        }

        function saveHistory(role, content) {
            try {
                chatHistory.push({ role: role, content: content });
                if (chatHistory.length > 50) {
                    chatHistory = chatHistory.slice(-50);
                }
                localStorage.setItem('chawrt_chat_history', JSON.stringify(chatHistory));
            } catch (e) {}
        }

        // Starter Suggestion Prompt Cards (ChatGPT style)
        function appendStarterPromptGrid() {
            const existing = document.getElementById('cw-starter-grid');
            if (existing) existing.remove();

            const isExpert = (userMode === 'expert');
            const starters = isExpert ? [
                { icon: '🌡️', title: '芯片与硬件温度', desc: '查看 CPU 与 MT7976 射频温度', query: '查看当前路由器 CPU 核心及 2.4G/5G 射频前端 (MT7976) 硬件温度与散热状态' },
                { icon: '🛡️', title: '安全基线全项体检', desc: '排查 WAN 口暴露与 SSH 策略', query: '对路由器进行全方位安全体检，检查 WAN 口管理面暴露、SSH 凭据策略、HTTPS 加密与系统隔离' },
                { icon: '⚡', title: 'PPE 硬件加速流表', desc: '查看 PPE 硬件转发与流表', query: '查看当前路由器的硬件加速（MediaTek PPE 硬件流量分流）运行状态与硬件流表' },
                { icon: '🩺', title: 'xDNS+xkcptun 体检', desc: '检测智能分流与加速隧道链路', query: '深度检测智能分流 (xDNS) 与网络加速 (xkcptun) 的全链路运行健康度，排查分流与加速是否存在异常，并在界面生成全链路诊断卡片' }
            ] : [
                { icon: '🌡️', title: '芯片发热与温度体检', desc: '查看 CPU 和无线芯片发热', query: '帮我查看一下当前路由器 CPU 和 5G/2.4G 无线芯片的实时温度与发热状况' },
                { icon: '🛡️', title: '路由器安全体检', desc: '排查外网暴露与弱密码', query: '帮我给这台路由器做一个全面的安全体检，排查外网端口暴露和密码安全隐患' },
                { icon: '🌐', title: '测一下能不能上网', desc: '测试外网通断与视频流畅度', query: '帮我全面测试路由器当前能否正常上网，延迟高不高、看视频卡不卡' },
                { icon: '📶', title: 'WiFi 信号与穿墙体检', desc: '体检 2.4G/5G 信号与避堵', query: '帮我全面体检家里 2.4G 和 5G Wi-Fi 信号，看看穿墙好不好，有没有受到邻居干扰' }
            ];

            const grid = E('div', {
                'id': 'cw-starter-grid',
                'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin: 12px 0 6px 0; width: 100%; max-width: 820px;'
            });

            starters.forEach(item => {
                const card = E('div', {
                    'class': 'cw-starter-card',
                    'click': function() {
                        const input = document.getElementById('chat-input');
                        if (input) {
                            input.value = item.query;
                            sendMessage();
                        }
                    }
                }, [
                    E('div', { 'style': 'font-size: 13.5px; font-weight: 700; color: var(--cw-text-main); display: flex; align-items: center; gap: 6px;' }, [
                        E('span', { 'style': 'font-size: 16px;' }, item.icon),
                        E('span', {}, item.title)
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); line-height: 1.4;' }, item.desc)
                ]);
                grid.appendChild(card);
            });

            chatWindow.appendChild(grid);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append initial greeting (Mode-Aware)
        function appendGreeting(saveToStorage) {
            const isExpert = (userMode === 'expert');
            const greetingText = isExpert
                ? `👋 **您好！我是您的路由器「小茶助手」🍵（⚡ 专家模式）。**\n\n小茶助手来自 **chaWrt**（最早源于 ChatGPT，谐音「茶 Wrt」）。当前已为您开启硬核技术遥测与 Linux 6.12 内核协议栈级深度排查模式，支持实时提取 MediaTek PPE 硬件流表、aw-bpf L7 协议分析、xDNS+xkcptun 隧道拓扑与全链路微秒级指标！\n\n您可以点击下方快捷指令或直接提问开始体验（顶栏可随时切换为 🌿小白模式）：`
                : `👋 **您好！我是您的路由器「小茶助手」🍵（🌿 小白模式）。**\n\n小茶助手来自 **chaWrt**。chaWrt 最早来自 **ChatGPT**，中文读起来像「茶 Wrt」，所以叫小茶助手。\n\n当前已为您开启贴心生活化模式，我已实时监控当前路由器的**外网上网状态**、**在线设备连接**与**系统健康状况**。当您遇到上不了网、网络卡顿，或者想查看连接设备与配置时，都可以直接在下方用日常口语吩咐我，无需去翻找复杂的 LuCI 菜单！\n\n您可以点击下方的快捷指令或直接提问开始体验（顶栏可随时切换为 ⚡专家模式）：`;
            appendMessage('assistant', greetingText, saveToStorage);
            appendStarterPromptGrid();
        }

        // Append Message to Chat Window
        function appendMessage(role, text, shouldSave) {
            const isUser = (role === 'user');
            const wrapper = E('div', {
                'class': 'cw-msg-row',
                'style': `display: flex; gap: 12px; ${isUser ? 'justify-content: flex-end;' : 'justify-content: flex-start;'}`
            });

            const avatar = E('div', {
                'class': 'cw-avatar',
                'style': `width: 34px; height: 34px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 18px; ${isUser ? 'background: #3b82f6; color: white; order: 2;' : 'background: #0f172a; color: white;'}`
            }, isUser ? '👤' : '🍵');

            const bubble = E('div', {
                'class': 'chat-bubble ' + (isUser ? 'user-bubble' : 'assistant-bubble'),
                'style': `padding: 12px 16px; border-radius: 12px; font-size: 14px; line-height: 1.6; word-break: break-word; ${isUser ? 'background: #2563eb; color: #ffffff; border-top-right-radius: 2px;' : 'background: var(--cw-bg-ai-msg); color: var(--cw-text-main); border-top-left-radius: 2px; border: 1px solid var(--cw-border);'}`
            });

            bubble.innerHTML = formatMarkdown(text);

            wrapper.appendChild(avatar);
            wrapper.appendChild(bubble);
            chatWindow.appendChild(wrapper);
            chatWindow.scrollTop = chatWindow.scrollHeight;

            if (shouldSave !== false) {
                saveHistory(role, text);
            }

            return bubble;
        }

        // Restore History on View Load
        function restoreChatHistory() {
            chatWindow.innerHTML = '';
            if (chatHistory && chatHistory.length > 0) {
                chatHistory.forEach(item => {
                    appendMessage(item.role, item.content, false);
                    if (item.role === 'user' || item.role === 'assistant') {
                        messages.push({ role: item.role, content: item.content });
                    }
                });
                if (chatHistory.length === 1 && chatHistory[0].role === 'assistant') {
                    appendStarterPromptGrid();
                }
            } else {
                appendGreeting(true);
            }
        }

        // Tool status indicator (Clear observability of luci.clawwrt ubus calls)
        function appendToolIndicator(toolName, argSummary) {
            const label = argSummary ? `${toolName}(${argSummary})` : toolName;
            const indicator = E('div', {
                'class': 'tool-call-indicator',
                'style': 'display: flex; flex-direction: column; gap: 4px; font-size: 12px; color: var(--cw-text-muted); background: var(--cw-bg-secondary); padding: 8px 14px; border-radius: 8px; border: 1px solid var(--cw-border); margin: 4px 0; width: fit-content; max-width: 90%;'
            }, [
                E('div', { 'class': 'indicator-header', 'style': 'display: flex; align-items: center; gap: 8px;' }, [
                    E('span', { 'style': 'font-size: 14px;' }, '⚙️'),
                    E('span', { 'class': 'indicator-text' }, `执行系统总线调用: ubus call luci.clawwrt ${label}`)
                ])
            ]);
            chatWindow.appendChild(indicator);
            chatWindow.scrollTop = chatWindow.scrollHeight;
            return indicator;
        }

        // Append Diff proposal card
        function appendDiffCard(param) {
            const card = E('div', {
                'style': 'background: var(--cw-bg-card); border: 2px solid #f59e0b; border-radius: 10px; padding: 14px 18px; margin: 10px 0; color: var(--cw-text-main); box-shadow: var(--cw-card-shadow); font-size: 13px;'
            }, [
                E('div', { 'style': 'font-weight: 700; font-size: 14px; margin-bottom: 6px; color: #b45309; display: flex; align-items: center; gap: 6px;' }, [
                    '🛡️ 待确认配置修改提案 (Human-in-the-Loop)'
                ]),
                E('div', { 'style': 'margin-bottom: 8px;' }, `说明: ${param.explanation || '用户请求修改配置'}`),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); padding: 8px 12px; border-radius: 6px; font-family: monospace; font-size: 12px; margin-bottom: 12px; color: var(--cw-text-main);' }, [
                    E('div', {}, `配置文件: ${param.package}.${param.section}.${param.option}`),
                    E('div', { 'style': 'color: #15803d; font-weight: 700;' }, `目标新值: "${param.value}"`),
                    param.reload_service ? E('div', { 'style': 'color: #6b7280;' }, `生效动作: 重载服务 [${param.reload_service}]`) : ''
                ]),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #16a34a; color: #fff; border: none; padding: 6px 16px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '正在应用...';
                            callUciApply(param.package, param.section, param.option, param.value, param.reload_service).then(res => {
                                if (!res || !res.success) {
                                    btn.disabled = false;
                                    btn.innerText = '❌ 写入失败';
                                    appendMessage('assistant', `❌ 配置写入失败: ${(res && res.message) || 'uci set 未成功'}`);
                                    return;
                                }
                                btn.innerText = '✅ 已成功应用并生效';
                                btn.style.background = '#4b5563';
                                appendMessage('assistant', `✅ 已经成功将配置 \`${param.package}.${param.section}.${param.option} = ${param.value}\` 应用至路由器${param.reload_service ? '，并已重载 ' + param.reload_service + ' 服务' : ''}！`);
                                refreshMetrics();
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 配置写入失败: ${err.message}`);
                            });
                        }
                    }, '✅ 授权并立即应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                        'click': function(ev) {
                            card.remove();
                            appendMessage('assistant', '已取消本次配置修改提案。路由器设置未发生变化。');
                        }
                    }, '❌ 取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        
        // Append WiFi Configuration Card (Rich Interactive Widget)
        
        // Append Core Service Configuration Card
        function appendServiceCard(param) {
            const svcNames = {
                'wifidogx': { name: '门户认证 (wifidogx)', icon: '🛡️', color: '#0284c7' },
                'xfrpc': { name: '内网穿透 (xfrpc)', icon: '🔗', color: '#7c3aed' },
                'xkcptun': { name: '网络加速 (xkcptun)', icon: '⚡', color: '#ea580c' },
                'xdns': { name: '智能分流 (xdns)', icon: '🔀', color: '#059669' },
                'ipsec': { name: 'StrongSwan IPsec VPN', icon: '🔐', color: '#dc2626' }
            };

            const svcInfo = svcNames[param.service] || { name: param.service, icon: '⚙️', color: '#2563eb' };
            const card = E('div', {
                'class': 'service-config-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${svcInfo.color}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': `font-weight: 700; font-size: 15px; color: #0f172a; display: flex; align-items: center; gap: 8px;` }, [
                        E('span', { 'style': 'font-size: 18px;' }, svcInfo.icon),
                        E('span', {}, svcInfo.name)
                    ]),
                    E('span', { 'style': `background: #f1f5f9; color: ${svcInfo.color}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #cbd5e1;` }, param.action_title || '配置变更')
                ]),
                E('div', { 'style': 'font-size: 13px; color: #475569; margin-bottom: 12px;' }, param.explanation || '用户请求修改该服务配置。'),
                
                // Parameter Overview Table
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main);' }, [
                    param.enabled !== undefined ? E('div', { 'style': 'margin-bottom: 4px;' }, [
                        E('strong', {}, '服务状态：'),
                        param.enabled === '1' ? E('span', { 'style': 'color: #16a34a; font-weight: 700;' }, '🟢 开启服务') : E('span', { 'style': 'color: #dc2626; font-weight: 700;' }, '🔴 关闭服务')
                    ]) : '',
                    param.server_addr ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '服务器地址：'), E('code', {}, param.server_addr)]) : '',
                    param.server_port ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '服务器端口：'), E('code', {}, param.server_port)]) : '',
                    param.token ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '认证 Token：'), E('code', {}, param.token)]) : '',
                    param.key ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '密钥 Key：'), E('code', {}, param.key)]) : '',
                    param.mode ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '运行模式：'), E('span', {}, param.mode)]) : '',
                    param.fec !== undefined ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'FEC 抗丢包：'), param.fec === '1' ? '已开启 FEC (前向纠错)' : '已关闭 FEC']) : '',
                    param.sndwnd ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '发送/接收窗口：'), `${param.sndwnd} / ${param.rcvwnd || param.sndwnd}`]) : '',
                    param.datashard ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'FEC 分片比例：'), `${param.datashard} 数据 + ${param.parityshard || 3} 冗余`]) : '',
                    param.xkcp_dns ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'DNS 加速端点：'), E('code', {}, param.xkcp_dns)]) : '',
                    param.xkcp_tcp ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'TCP 加速端点：'), E('code', {}, param.xkcp_tcp)]) : '',
                    param.xkcp_udp ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'UDP 加速端点：'), E('code', {}, param.xkcp_udp)]) : '',
                    param.gateway ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '对端网关：'), E('code', {}, param.gateway)]) : '',
                    param.disable_portal_auth !== undefined ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '免认证直通：'), param.disable_portal_auth === '1' ? '已开启免认证' : '已关闭 (强制认证)']) : '',
                    param.wired_passed !== undefined ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '有线免认证：'), param.wired_passed === '1' ? '有线免认证' : '有线也需认证']) : '',
                    param.auth_server_mode ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '认证模式：'), E('span', {}, param.auth_server_mode === 'cloud' ? '云端认证 (Cloud)' : '本地认证 (Local)')]) : '',
                    param.local_portal ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '跳转网站：'), E('code', {}, param.local_portal)]) : '',
                    param.long_conn_mode ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '长连接方式：'), E('code', {}, `${param.long_conn_mode.toUpperCase()}${param.long_conn_addr ? ' (' + param.long_conn_addr + (param.long_conn_port ? ':' + param.long_conn_port : '') + ')' : ''}`)]) : '',
                    param.device_id ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '设备 ID：'), E('code', {}, param.device_id)]) : '',
                    param.gateway_id ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '网关 ID：'), E('code', {}, param.gateway_id)]) : '',
                    param.gateway_channel ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '网关渠道：'), E('code', {}, param.gateway_channel)]) : '',
                    param.privileged_ops_secret ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '特权管控密钥：'), E('code', {}, '已配置')]) : '',
                    param.location_id ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '场所 ID：'), E('code', {}, param.location_id)]) : '',
                    param.ap_device_id ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, 'AP 设备 ID：'), E('code', {}, param.ap_device_id)]) : '',
                    (param.ap_longitude || param.ap_latitude) ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '位置经纬度：'), E('code', {}, `${param.ap_longitude || '-'}, ${param.ap_latitude || '-'}`)]) : ''
                ]),

                // Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${svcInfo.color}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在写入配置并重启服务...';
                            
                            callSetServiceDetail(
                                param.service,
                                param.enabled,
                                param.server_addr,
                                param.server_port,
                                param.key,
                                param.token,
                                param.mode,
                                param.gateway,
                                param.disable_portal_auth,
                                param.wired_passed,
                                param.auth_server_mode,
                                param.fec,
                                param.sndwnd,
                                param.rcvwnd,
                                param.datashard,
                                param.parityshard,
                                param.xkcp_dns,
                                param.xkcp_tcp,
                                param.xkcp_udp,
                                param.ifname,
                                param.local_portal,
                                param.long_conn_mode,
                                param.long_conn_addr,
                                param.long_conn_port,
                                param.long_conn_path,
                                param.mqtt_username,
                                param.mqtt_password,
                                param.device_id,
                                param.gateway_id,
                                param.gateway_channel,
                                param.privileged_ops_secret,
                                param.location_id,
                                param.ap_device_id,
                                param.ap_mac_address,
                                param.ap_longitude,
                                param.ap_latitude
                            ).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 配置已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **[${svcInfo.name}] 配置已成功更新并生效！**\n\n${res.message || '服务已完成重载运行。'}`);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 服务配置写入失败: ${err.message}`);
                            });
                        }
                    }, '✅ 确认并立即应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对 [${svcInfo.name}] 的修改提案。服务保持原配置运行。`);
                        }
                    }, '❌ 取消')
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendXdnsDomainCard(param) {
            const isAdd = (param.action === 'add');
            const isDel = (param.action === 'remove' || param.action === 'del');
            const isAddIp = (param.action === 'add_ip');
            const isDelIp = (param.action === 'remove_ip' || param.action === 'del_ip');
            const isClearIps = (param.action === 'clear_ips' || param.action === 'flush');
            const isReload = (param.action === 'reload');

            let actionText = '智能分流规则调整';
            let actionColor = '#059669';
            let confirmBtnText = '✅ 确认操作';
            let targetLabel = '目标域名：';
            let targetVal = param.domain || (param.ip ? param.ip : '全量规则');
            let detailDesc = '';

            if (isAdd) {
                actionText = '新增加速分流域名';
                actionColor = '#059669';
                confirmBtnText = '✅ 确认添加到分流表';
                detailDesc = '确认后将立即注入内核 eBPF 动态分流表，该域名的后续 DNS 与 TCP 流量将走抗丢包加速通道。';
            } else if (isDel) {
                actionText = '移除加速域名';
                actionColor = '#dc2626';
                confirmBtnText = '🗑️ 确认移除该域名';
                detailDesc = '确认后将从内核分流表及规则文件中移除，恢复标准直连。';
            } else if (isAddIp) {
                const ttlSec = parseInt(param.ttl, 10);
                const isTemp = (!isNaN(ttlSec) && ttlSec > 0);
                actionText = isTemp ? '添加临时重定向 IP' : '添加静态重定向 IP';
                actionColor = '#059669';
                confirmBtnText = isTemp ? '✅ 确认添加临时重定向' : '✅ 确认添加静态重定向';
                targetLabel = '重定向 IPv4：';
                targetVal = param.ip || '';
                detailDesc = isTemp
                    ? `确认后将写入内核 eBPF 临时重定向表，有效期 ${ttlSec} 秒，到期自动失效，不写入持久化配置文件。`
                    : '确认后将立即写入内核 eBPF 重定向表及持久化配置文件 (static_ips.txt)，目标 IP 的所有 TCP SYN 流量将永久进入加速通道。';
            } else if (isDelIp) {
                actionText = '移除静态重定向 IP';
                actionColor = '#dc2626';
                confirmBtnText = '🗑️ 确认移除 IP 重定向';
                targetLabel = '目标 IPv4：';
                targetVal = param.ip || '';
                detailDesc = '确认后将从内核 eBPF 分流表及 static_ips.txt 中移除，恢复标准路由。';
            } else if (isClearIps) {
                actionText = '清空内核分流 IP 缓存';
                actionColor = '#d97706';
                confirmBtnText = '🧹 确认清空 IP 缓存';
                targetLabel = '清理范围：';
                targetVal = '内核 eBPF 动态劫持 IP 集合 (xdns_ip_set)';
                detailDesc = '清空当前内核中所有已解析学习的劫持 IP 映射，后续访问将重新触发分流 DNS 解析。';
            } else if (isReload) {
                actionText = '重载分流域名规则';
                actionColor = '#2563eb';
                confirmBtnText = '🔄 确认重载规则';
                targetLabel = '规则来源：';
                targetVal = '/etc/xdns/proxy_domains.txt';
                detailDesc = '从持久化规则文件全量重新加载所有域名至内核 eBPF 表，并清除历史动态 IP 缓存。';
            }

            const card = E('div', {
                'class': 'xdns-domain-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${actionColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0f172a; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🔀'),
                        E('span', {}, '智能分流 (xdns) 规则调整')
                    ]),
                    E('span', { 'style': `background: #f1f5f9; color: ${actionColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #cbd5e1;` }, actionText)
                ]),
                E('div', { 'style': 'font-size: 13px; color: #475569; margin-bottom: 12px;' }, param.explanation || `用户请求${actionText}。`),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'margin-bottom: 4px;' }, [
                        E('strong', {}, targetLabel),
                        E('code', { 'style': 'font-weight: 700; font-size: 14px; color: #0284c7;' }, targetVal)
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted);' }, detailDesc)
                ]),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${actionColor}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在提交内核生效...';
                            callManageXdnsDomain(param.action, param.domain || '', param.ip || '', param.ttl || '').then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 操作已生效';
                                    btn.style.background = '#16a34a';
                                    let extraStats = '';
                                    if (res.total_domains !== undefined) extraStats += `\n• **当前加速域名总数**：${res.total_domains}`;
                                    if (res.total_static_ips !== undefined) extraStats += `\n• **当前静态重定向 IP 数**：${res.total_static_ips}`;
                                    appendMessage('assistant', `🎉 **智能分流管理操作成功！**\n\n• **目标**：\`${targetVal}\`\n• **动作**：${actionText}\n• **结果**：${res.message || '内核与持久化配置已同步更新。'}${extraStats}`);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 智能分流操作失败: ${err.message}`);
                            });
                        }
                    }, confirmBtnText),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对 [${targetVal}] 的${actionText}提案。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendXkcptunTunnelCard(param) {
            const isAdd = (param.action === 'add' || param.action === 'set');
            const isDel = (param.action === 'remove' || param.action === 'del');
            const isEnable = (param.action === 'enable');
            const isDisable = (param.action === 'disable');

            let actionText = '管理加速隧道';
            let actionColor = '#ea580c';
            let confirmBtnText = '✅ 确认操作';
            let icon = '⚡';

            if (isAdd) {
                actionText = '新增/修改加速隧道';
                actionColor = '#ea580c';
                confirmBtnText = '✅ 确认添加并应用';
                icon = '➕';
            } else if (isDel) {
                actionText = '删除网络加速隧道';
                actionColor = '#dc2626';
                confirmBtnText = '🗑️ 确认删除该隧道';
                icon = '🗑️';
            } else if (isEnable) {
                actionText = '启用加速隧道';
                actionColor = '#16a34a';
                confirmBtnText = '▶️ 确认启用隧道';
                icon = '▶️';
            } else if (isDisable) {
                actionText = '停用加速隧道';
                actionColor = '#d97706';
                confirmBtnText = '⏸️ 确认停用隧道';
                icon = '⏸️';
            }

            const card = E('div', {
                'class': 'xkcptun-tunnel-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${actionColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0f172a; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, icon),
                        E('span', {}, '网络加速 (xkcptun) 隧道变更')
                    ]),
                    E('span', { 'style': `background: #f1f5f9; color: ${actionColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #cbd5e1;` }, actionText)
                ]),
                E('div', { 'style': 'font-size: 13px; color: #475569; margin-bottom: 12px;' }, param.explanation || `用户请求${actionText}。`),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '隧道名称：'), E('code', {}, param.tunnel_name || '新隧道')]),
                    param.proto ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '协议类型：'), E('span', { 'style': 'text-transform: uppercase; font-weight: 700;' }, param.proto)]) : '',
                    param.proxy_type ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '代理类型：'), E('span', {}, param.proxy_type === 'redir' ? '透明代理 (redir)' : '端口转发 (forward)')]) : '',
                    param.local_port ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '本地监听端口：'), E('code', {}, param.local_port)]) : '',
                    param.target_addr ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '转发目标地址：'), E('code', { 'color': '#ea580c', 'font-weight': 700 }, `${param.target_addr}:${param.target_port || ''}`)]) : ''
                ]),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${actionColor}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在提交并重启 xkcptun...';
                            callManageXkcptunTunnel(
                                param.action,
                                param.tunnel_name,
                                param.proto,
                                param.proxy_type,
                                param.local_port,
                                param.local_interface,
                                param.target_addr,
                                param.target_port,
                                param.enabled
                            ).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 操作已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **网络加速隧道调整成功！**\n\n• **隧道**：\`${param.tunnel_name}\`\n• **动作**：${actionText}\n• **结果**：${res.message || '服务配置已更新并重启生效。'}`);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 加速隧道操作失败: ${err.message}`);
                            });
                        }
                    }, confirmBtnText),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对加速隧道 [${param.tunnel_name || '未指定'}] 的操作提案。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function generateRandomHex(bytes) {
            bytes = bytes || 16;
            const arr = new Uint8Array(bytes);
            if (window.crypto && window.crypto.getRandomValues) {
                window.crypto.getRandomValues(arr);
            } else {
                for (let i = 0; i < bytes; i++) arr[i] = Math.floor(Math.random() * 256);
            }
            return Array.from(arr).map(b => b.toString(16).padStart(2, '0')).join('');
        }

        function sanitizeHtml(str) {
            return String(str == null ? '' : str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
        }

        function escapeHtml(str) {
            return sanitizeHtml(str);
        }

        function isSafeHttpUrl(url) {
            return /^https?:\/\/[^\s"'<>]+$/i.test(String(url || '').trim());
        }

        async function pollVpsDeployJob(initialRes) {
            if (!initialRes || !initialRes.pending || !initialRes.job_id) {
                return initialRes;
            }
            for (let i = 0; i < 120; i++) {
                await new Promise(resolve => setTimeout(resolve, 1500));
                const st = await callGetVpsDeployStatus(initialRes.job_id);
                if (st && st.done) {
                    return st;
                }
                if (st && st.success === false && !st.pending) {
                    return st;
                }
            }
            return { success: false, message: '部署等待超时（超过 180 秒）' };
        }

        function appendSwitchPortProposalCard(param) {
            const newPort = param.new_port || 'random';
            const card = E('div', {
                'class': 'port-switch-proposal-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🔀'),
                        E('span', {}, '网络加速 UDP 通信端口跳跃授权确认')
                    ]),
                    E('span', { 'style': 'background: #f0f9ff; color: #0284c7; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #bae6fd;' }, '需用户授权')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' },
                    param.explanation || '检测到当前网络加速端口存在高丢包或 QoS 限速，提议切换至新的可用 UDP 通信端口以改善连接质量。'
                ),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'display: flex; justify-content: space-between; margin-bottom: 6px;' }, [
                        E('span', { 'style': 'color: var(--cw-text-muted);' }, '拟切换目标端口：'),
                        E('code', { 'style': 'font-weight: 700; color: #0284c7;' }, newPort === 'random' ? '系统从 VPS 防火墙重定向池中随机选取' : newPort)
                    ]),
                    E('div', { 'style': 'font-size: 11.5px; color: #0284c7; line-height: 1.4; border-top: 1px dashed var(--cw-border); padding-top: 6px; margin-top: 6px;' },
                        '🛡️ 防火墙重定向规则校验：系统将严格校验新端口是否命中远端 VPS 防火墙的 PREROUTING REDIRECT 规则池（或原生主端口），杜绝盲目切换导致断网故障。'
                    )
                ]),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在校验规则并切换端口...';
                            callSwitchAccelerationPort(param.new_port || 'random').then(hopRes => {
                                if (hopRes && hopRes.success) {
                                    btn.innerText = '✅ 端口切换成功';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **UDP 端口跳跃优化成功！**\n\n• **原端口**：\`${hopRes.old_port}\`\n• **新端口**：\`${hopRes.new_port}\` (${hopRes.target_type || '重定向跳跃池'})\n• **防火墙重定向池**：\`${hopRes.hop_range || '已校验'}\`\n• **客户端状态**：${hopRes.client_alive ? '🟢 守护进程正常运行' : '🟡 客户端正在重载'}\n• **结果说明**：${hopRes.message}`);
                                    callGetAccelerationStatus().then(newDiag => {
                                        appendAccelerationCard(newDiag);
                                    });
                                } else {
                                    btn.innerText = '❌ 切换失败: ' + ((hopRes && hopRes.message) || '未知错误');
                                    btn.style.background = '#dc2626';
                                    btn.disabled = false;
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 执行异常: ' + err.message;
                                btn.style.background = '#dc2626';
                                btn.disabled = false;
                            });
                        }
                    }, '确认切换端口'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-muted); border: 1px solid var(--cw-border); padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendFixAccelerationProposalCard(param) {
            const card = E('div', {
                'class': 'fix-acceleration-proposal-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #2563eb; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🛠️'),
                        E('span', {}, '智能分流与网络加速链路自愈授权确认')
                    ]),
                    E('span', { 'style': 'background: #eff6ff; color: #2563eb; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #bfdbfe;' }, '需用户授权')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' },
                    param.explanation || '小茶助手检测到链路异常，提议一键清理失效内核 TC-eBPF 映射表并重启 xkcptun 守护进程以自愈链路。'
                ),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在自愈链路...';
                            callFixAccelerationPipeline().then(fixRes => {
                                if (fixRes && fixRes.success) {
                                    btn.innerText = '✅ 自愈成功';
                                    btn.style.background = '#16a34a';
                                    callGetAccelerationStatus().then(newDiag => {
                                        appendAccelerationCard(newDiag);
                                    });
                                } else {
                                    btn.innerText = '❌ 自愈失败: ' + ((fixRes && fixRes.message) || '未知错误');
                                    btn.style.background = '#dc2626';
                                    btn.disabled = false;
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 执行异常: ' + err.message;
                                btn.style.background = '#dc2626';
                                btn.disabled = false;
                            });
                        }
                    }, '确认执行链路自愈'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-muted); border: 1px solid var(--cw-border); padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendAccelerationCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            const health = res.health || 'healthy';
            const xdns = res.xdns || {};
            const xkcptun = res.xkcptun || {};
            const findings = Array.isArray(res.findings) ? res.findings : [];
            const diagnosis = res.diagnosis || '智能分流与网络加速状态检查完毕。';
            const lastError = res.last_error || '';

            let healthColor = '#16a34a';
            let healthIcon = '🟢';
            let healthText = '链路健康 · 运行正常';
            let healthBg = 'var(--cw-bg-subtle)';

            if (health === 'warning') {
                healthColor = '#d97706';
                healthIcon = '🟡';
                healthText = '存在告警 · 需注意';
            } else if (health === 'error') {
                healthColor = '#dc2626';
                healthIcon = '🔴';
                healthText = '链路异常 · 需排查';
            }

            function fmtBytes(bytes) {
                bytes = parseInt(bytes, 10) || 0;
                if (bytes < 1024) return bytes + ' B';
                if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
                if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
                return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GB';
            }

            const card = E('div', {
                'class': 'acceleration-diag-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${healthColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                // Header
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '⚡'),
                        E('span', {}, '智能分流与网络加速全链路诊断 (xDNS + xkcptun)')
                    ]),
                    E('span', { 'style': `background: var(--cw-bg-secondary); color: ${healthColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid ${healthColor};` }, `${healthIcon} ${healthText}`)
                ]),

                // Overall Diagnosis Banner
                E('div', { 'style': `background: ${healthBg}; border-left: 4px solid ${healthColor}; border-radius: 6px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; color: var(--cw-text-main); line-height: 1.5;` }, [
                    E('strong', {}, '诊断结论：'),
                    E('span', {}, diagnosis)
                ]),

                // Log Warning Banner if lastError exists
                lastError ? E('div', { 'style': 'background: rgba(220, 38, 38, 0.08); border: 1px solid #dc2626; border-radius: 6px; padding: 8px 12px; margin-bottom: 14px; font-size: 12px; color: #dc2626; display: flex; align-items: center; gap: 6px;' }, [
                    E('span', { 'style': 'font-size: 14px;' }, '⚠️'),
                    E('strong', {}, '日志报警：'),
                    E('span', {}, lastError)
                ]) : '',

                // Dual-Engine Health HUD Grid (2 Columns on Desktop, 1 on Mobile)
                E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 12px; margin-bottom: 14px;' }, [
                    // Engine 1: xDNS eBPF
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px;' }, [
                        E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px dashed var(--cw-border);' }, [
                            E('strong', { 'style': 'color: #059669; font-size: 13px; display: flex; align-items: center; gap: 6px;' }, [
                                E('span', {}, '🔀'),
                                E('span', {}, 'xDNS 内核分流 (eBPF)')
                            ]),
                            E('span', { 'style': `font-size: 11px; font-weight: 600; padding: 1px 6px; border-radius: 4px; ${xdns.running ? 'background: rgba(22, 163, 74, 0.1); color: #16a34a;' : 'background: rgba(220, 38, 38, 0.1); color: #dc2626;'}` }, xdns.running ? '🟢 已挂载运行' : '🔴 未挂载')
                        ]),
                        E('div', { 'style': 'font-size: 12px; color: var(--cw-text-main); display: flex; flex-direction: column; gap: 4px;' }, [
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, 'TC 过滤器挂载：'),
                                E('span', {}, `${xdns.ifname || 'br-lan'} (In: ${xdns.ingress_attached ? '✅' : '❌'}, Eg: ${xdns.egress_attached ? '✅' : '❌'})`)
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '分流规则与目标IP：'),
                                E('span', { 'style': 'font-weight: 600; color: #0284c7;' }, `${xdns.domains_count || 0} 域名 · ${xdns.active_ips_count || 0} 动态IP${xdns.static_ips_count ? ' (含 ' + xdns.static_ips_count + ' 静态)' : ''}`)
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, 'DNS 拦截与学习：'),
                                E('span', {}, `${xdns.dns_proxied || 0} 代理 · ${xdns.dns_learned || 0} 学习 · ${xdns.dns_passed || 0} 放行${xdns.dns_failed ? ' · <span style="color:#dc2626;">' + xdns.dns_failed + ' 失败</span>' : ''}`)
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '已加速 TCP 流量：'),
                                E('span', { 'style': 'font-weight: 600; color: #16a34a;' }, `${xdns.tcp_conns || 0} 累计连接${xdns.active_sessions ? ' (' + xdns.active_sessions + ' 活跃)' : ''} · ${fmtBytes(xdns.tcp_bytes)}${xdns.tcp_packets ? ' (' + xdns.tcp_packets + ' 包)' : ''}`)
                            ])
                        ])
                    ]),

                    // Engine 2: xkcptun
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px;' }, [
                        E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; padding-bottom: 6px; border-bottom: 1px dashed var(--cw-border);' }, [
                            E('strong', { 'style': 'color: #ea580c; font-size: 13px; display: flex; align-items: center; gap: 6px;' }, [
                                E('span', {}, '⚡'),
                                E('span', {}, 'xkcptun 网络加速 (KCP)')
                            ]),
                            E('span', { 'style': `font-size: 11px; font-weight: 600; padding: 1px 6px; border-radius: 4px; ${xkcptun.running ? 'background: rgba(22, 163, 74, 0.1); color: #16a34a;' : 'background: rgba(220, 38, 38, 0.1); color: #dc2626;'}` }, xkcptun.running ? `🟢 运行中 (PID ${xkcptun.pid})` : '🔴 未运行')
                        ]),
                        E('div', { 'style': 'font-size: 12px; color: var(--cw-text-main); display: flex; flex-direction: column; gap: 4px;' }, [
                            E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '加速节点地址：'),
                                E('span', { 'style': 'font-family: monospace; font-weight: 600; display: flex; align-items: center; gap: 6px;' }, [
                                    E('span', {}, `${xkcptun.server_addr || '已配置'}:${xkcptun.server_port || '9089'}`),
                                    xkcptun.is_hopped_port ? E('span', {
                                        'style': 'font-size: 11px; color: #0284c7; background: rgba(2, 132, 199, 0.1); padding: 1px 6px; border-radius: 4px; font-weight: normal; font-family: sans-serif;'
                                    }, `重定向池: ${xkcptun.hop_range || '已激活'}`) : ''
                                ])
                            ]),
                            (xkcptun.client_version || xkcptun.server_version) ? E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '两端版本对齐：'),
                                E('span', { 'style': `font-family: monospace; font-size: 11.5px; font-weight: 600; color: ${(xkcptun.version_status === 'proto_mismatch' || xkcptun.version_status === 'server_stopped') ? '#dc2626' : (xkcptun.version_status === 'major_mismatch' ? '#d97706' : '#16a34a')};` },
                                    xkcptun.server_version
                                        ? `${xkcptun.version_status === 'aligned' ? '✅' : (xkcptun.version_status === 'patch_diff' ? '🟢' : (xkcptun.version_status === 'major_mismatch' ? '⚠️' : '❌'))} C:${xkcptun.client_version || '?'} / S:${xkcptun.server_version}`
                                        : `C:${xkcptun.client_version || '?'} (服务端未纳管免密)`)
                            ]) : '',
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '本地服务端口：'),
                                E('span', {}, `TCP:12345 ${xkcptun.listen_12345 ? '✅' : '❌'} | UDP:5353 ${xkcptun.listen_5353 ? '✅' : '❌'}`)
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, 'UDP DNS 转发探测：'),
                                E('span', { 'style': `font-weight: 600; color: ${xkcptun.udp_dns_ok && !xkcptun.udp_unidirectional ? '#16a34a' : '#dc2626'};` },
                                    xkcptun.udp_dns_ok && !xkcptun.udp_unidirectional
                                        ? `✅ 实测连通 (↑${fmtBytes(xkcptun.dns_tunnel_bytes_in)} / ↓${fmtBytes(xkcptun.dns_tunnel_bytes_out)})`
                                        : `❌ ${xkcptun.udp_dns_probe === 'not_listening' ? '端口未监听' : (xkcptun.udp_unidirectional ? '单向无回包' : '探测超时')} (↑${fmtBytes(xkcptun.dns_tunnel_bytes_in)} / ↓${fmtBytes(xkcptun.dns_tunnel_bytes_out)})`)
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, 'TCP 加速与转发：'),
                                E('span', { 'style': `font-weight: 600; color: ${xkcptun.tcp_unidirectional ? '#dc2626' : (xkcptun.tcp_fwd_probe === 'timeout' ? '#d97706' : '#16a34a')};` },
                                    xkcptun.tcp_unidirectional
                                        ? `❌ 单向无回包 (↑${fmtBytes(xkcptun.redir_tunnel_bytes_in)} / ↓0 B)`
                                        : (xkcptun.tcp_fwd_probe === 'ok'
                                            ? `✅ ${xkcptun.tcp_fwd_name || 'forward'}:${xkcptun.tcp_fwd_port || ''} 连通 · redir (↑${fmtBytes(xkcptun.redir_tunnel_bytes_in)} / ↓${fmtBytes(xkcptun.redir_tunnel_bytes_out)})`
                                            : (xkcptun.tcp_fwd_probe === 'timeout'
                                                ? `⚠️ ${xkcptun.tcp_fwd_name || 'forward'}:${xkcptun.tcp_fwd_port || ''} 超时 · redir (↑${fmtBytes(xkcptun.redir_tunnel_bytes_in)} / ↓${fmtBytes(xkcptun.redir_tunnel_bytes_out)})`
                                                : `✅ 双向正常 (↑${fmtBytes(xkcptun.redir_tunnel_bytes_in)} / ↓${fmtBytes(xkcptun.redir_tunnel_bytes_out)})`)))
                            ]),
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '隧道与活跃连接：'),
                                E('span', { 'style': 'font-weight: 600; color: #ea580c;' }, `${xkcptun.total_tunnels || 0} 条隧道 · ${xkcptun.active_conns || 0} 个活跃并发${xkcptun.total_conns ? ' (' + xkcptun.total_conns + ' 累计)' : ''}`)
                            ]),
                            (xkcptun.bytes_in || xkcptun.bytes_out) ? E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, '加速吞吐与流速：'),
                                E('span', { 'style': 'font-weight: 600; color: #2563eb;' }, `📥 ${fmtBytes(xkcptun.bytes_out || 0)}${xkcptun.tx_rate_bps ? ' (' + fmtBytes(xkcptun.tx_rate_bps) + '/s)' : ''} · 📤 ${fmtBytes(xkcptun.bytes_in || 0)}${xkcptun.rx_rate_bps ? ' (' + fmtBytes(xkcptun.rx_rate_bps) + '/s)' : ''}`)
                            ]) : '',
                            E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                E('span', { 'style': 'color: var(--cw-text-muted);' }, 'HTTP 监控端点：'),
                                E('span', {}, `:9086 ${xkcptun.listen_9086 ? '✅ 就绪' : '❌ 未响应'}`)
                            ])
                        ])
                    ])
                ]),

                // Findings Breakdown
                findings.length > 0 ? E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-size: 12px; font-weight: 700; color: var(--cw-text-muted); margin-bottom: 6px;' }, '🔍 关键指标巡检项：'),
                    E('div', { 'style': 'display: flex; flex-direction: column; gap: 6px;' }, findings.map(f => {
                        let fColor = '#16a34a';
                        let fIcon = '✅';
                        if (f.type === 'warning') { fColor = '#d97706'; fIcon = '⚠️'; }
                        else if (f.type === 'error') { fColor = '#dc2626'; fIcon = '❌'; }
                        return E('div', { 'style': 'font-size: 12px; display: flex; align-items: flex-start; gap: 6px;' }, [
                            E('span', {}, fIcon),
                            E('div', {}, [
                                E('strong', { 'style': `color: ${fColor}; margin-right: 4px;` }, f.title + ':'),
                                E('span', { 'style': 'color: var(--cw-text-main);' }, f.desc)
                            ])
                        ]);
                    }))
                ]) : '',

                // Collapsible Tunnel Details if available
                xkcptun.monitor_summary ? E('details', { 'style': 'margin-bottom: 14px; font-size: 12px; color: var(--cw-text-muted);' }, [
                    E('summary', { 'style': 'cursor: pointer; user-select: none; font-weight: 600; color: var(--cw-text-sub);' }, '📋 查看加速隧道拓扑详情 (' + (xkcptun.total_tunnels || 0) + ' 条隧道)'),
                    E('pre', { 'style': 'background: var(--cw-bg-secondary); border: 1px solid var(--cw-border); border-radius: 6px; padding: 8px 10px; margin-top: 6px; font-size: 11px; overflow-x: auto; font-family: monospace; color: var(--cw-text-main);' }, xkcptun.monitor_summary)
                ]) : '',

                // Action Bar
                E('div', { 'style': 'display: flex; flex-wrap: wrap; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在清理 BPF Map 并自愈链路...';
                            callFixAccelerationPipeline().then(fixRes => {
                                btn.innerText = '✅ 自愈成功，正在刷新诊断...';
                                callGetAccelerationStatus().then(newDiag => {
                                    card.remove();
                                    appendAccelerationCard(newDiag);
                                    appendMessage('assistant', `🎉 **智能分流与网络加速全链路自愈成功！**\n\n${(fixRes && fixRes.message) || '已重新挂载 eBPF 过滤器并重启 xkcptun 加速客户端。'}`);
                                });
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '❌ 自愈执行失败: ' + err.message;
                            });
                        }
                    }, '🛠️ 一键自愈并重建链路'),

                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600; display: flex; align-items: center; gap: 6px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在跳跃切换端口...';
                            callSwitchAccelerationPort('random').then(hopRes => {
                                btn.innerText = '✅ 跳跃完成，正在刷新诊断...';
                                callGetAccelerationStatus().then(newDiag => {
                                    card.remove();
                                    appendAccelerationCard(newDiag);
                                    appendMessage('assistant', `🎉 **UDP 端口跳跃优化成功！**\n\n• **原端口**：\`${(hopRes && hopRes.old_port) || '-'}\`\n• **新目标端口**：\`${(hopRes && hopRes.new_port) || '-'}\`\n• **优化说明**：${(hopRes && hopRes.message) || '已切换至全新 UDP 端口，有效规避单端口 QoS 限速与网络抖动。'}`);
                                });
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '❌ 跳跃失败: ' + err.message;
                            });
                        }
                    }, '🔀 端口跳跃优化 (换UDP通信端口)'),

                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px; display: flex; align-items: center; gap: 6px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在重新检测...';
                            callGetAccelerationStatus().then(newDiag => {
                                card.remove();
                                appendAccelerationCard(newDiag);
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '❌ 检测失败: ' + err.message;
                            });
                        }
                    }, '🔄 重新检测'),

                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-muted); border: 1px solid var(--cw-border); padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                        }
                    }, '收起卡片')
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append Temperature & Thermal Telemetry Card
        function appendTemperatureCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            const cpuTemp = res.cpu_temp || '未知';
            const w24Temp = res.wifi_24g_temp || '未知';
            const w5gTemp = res.wifi_5g_temp || '未知';
            const status = res.thermal_status || 'normal';
            const statusDesc = res.status_desc || '各芯片温度正常';

            const cpuNum = parseFloat(cpuTemp) || 0;
            const w24Num = parseFloat(w24Temp) || 0;
            const w5gNum = parseFloat(w5gTemp) || 0;

            const getTempColor = function(t) {
                if (t >= 85) return '#dc2626';
                if (t >= 75) return '#d97706';
                return '#16a34a';
            };

            const getTempBg = function(t) {
                if (t >= 85) return 'rgba(239, 68, 68, 0.1)';
                if (t >= 75) return 'rgba(245, 158, 11, 0.1)';
                return 'rgba(22, 163, 74, 0.1)';
            };

            let badgeText = '🟢 散热良好 · 状态正常';
            let badgeBg = 'rgba(16, 185, 129, 0.12)';
            let badgeColor = '#059669';
            let cardBorder = '#10b981';

            if (status === 'critical' || cpuNum >= 85 || w24Num >= 85 || w5gNum >= 85) {
                badgeText = '🔴 过热警报 · 建议降温';
                badgeBg = 'rgba(239, 68, 68, 0.15)';
                badgeColor = '#dc2626';
                cardBorder = '#ef4444';
            } else if (status === 'warm' || cpuNum >= 75 || w24Num >= 75 || w5gNum >= 75) {
                badgeText = '🟡 温度偏高 · 负载较大';
                badgeBg = 'rgba(245, 158, 11, 0.15)';
                badgeColor = '#d97706';
                cardBorder = '#f59e0b';
            }

            const card = E('div', {
                'class': 'temperature-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${cardBorder}; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow); transition: all 0.3s;`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid var(--cw-border); padding-bottom: 10px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 20px;' }, '🌡️'),
                        E('span', {}, '路由器芯片实时温度与发热遥测')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 6px; align-items: center;' }, [
                        E('span', {
                            'id': 'temp-status-badge',
                            'style': `background: ${badgeBg}; color: ${badgeColor}; padding: 3px 10px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid ${badgeColor}33;`
                        }, badgeText),
                        E('span', { 'style': 'background: var(--cw-chip-bg); color: var(--cw-chip-text); padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 600;' }, 'MediaTek MT7981 + MT7976')
                    ])
                ]),

                // 3 Gauges Grid
                E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; margin-bottom: 14px;' }, [
                    // CPU Box
                    E('div', {
                        'id': 'box-cpu-temp',
                        'style': `background: ${getTempBg(cpuNum)}; border: 1px solid ${getTempColor(cpuNum)}40; border-radius: 10px; padding: 12px 14px;`
                    }, [
                        E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); display: flex; justify-content: space-between; align-items: center;' }, [
                            E('span', {}, '🔥 CPU 处理器 (双核 A53)'),
                            E('span', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted);' }, 'SoC 核心')
                        ]),
                        E('div', {
                            'id': 'val-cpu-temp',
                            'style': `font-size: 24px; font-weight: 800; color: ${getTempColor(cpuNum)}; margin: 6px 0 4px 0; font-family: monospace;`
                        }, `${cpuTemp}°C`),
                        E('div', { 'style': 'background: rgba(0,0,0,0.06); height: 6px; border-radius: 3px; overflow: hidden; margin-top: 6px;' }, [
                            E('div', {
                                'id': 'bar-cpu-temp',
                                'style': `width: ${Math.min(100, Math.max(10, cpuNum)) % 100}%; height: 100%; background: ${getTempColor(cpuNum)}; transition: width 0.4s ease;`
                            })
                        ]),
                        E('div', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted); margin-top: 5px; display: flex; justify-content: space-between;' }, [
                            E('span', {}, '0°C'),
                            E('span', {}, '安全门限 < 85°C'),
                            E('span', {}, '100°C')
                        ])
                    ]),

                    // 2.4G Box
                    E('div', {
                        'id': 'box-w24-temp',
                        'style': `background: ${getTempBg(w24Num)}; border: 1px solid ${getTempColor(w24Num)}40; border-radius: 10px; padding: 12px 14px;`
                    }, [
                        E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); display: flex; justify-content: space-between; align-items: center;' }, [
                            E('span', {}, '📶 2.4G 射频前端芯片'),
                            E('span', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted);' }, 'phy0 (MT7976)')
                        ]),
                        E('div', {
                            'id': 'val-w24-temp',
                            'style': `font-size: 24px; font-weight: 800; color: ${getTempColor(w24Num)}; margin: 6px 0 4px 0; font-family: monospace;`
                        }, `${w24Temp}°C`),
                        E('div', { 'style': 'background: rgba(0,0,0,0.06); height: 6px; border-radius: 3px; overflow: hidden; margin-top: 6px;' }, [
                            E('div', {
                                'id': 'bar-w24-temp',
                                'style': `width: ${Math.min(100, Math.max(10, w24Num)) % 100}%; height: 100%; background: ${getTempColor(w24Num)}; transition: width 0.4s ease;`
                            })
                        ]),
                        E('div', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted); margin-top: 5px; display: flex; justify-content: space-between;' }, [
                            E('span', {}, '0°C'),
                            E('span', {}, 'PA 射频工作温区'),
                            E('span', {}, '100°C')
                        ])
                    ]),

                    // 5G Box
                    E('div', {
                        'id': 'box-w5g-temp',
                        'style': `background: ${getTempBg(w5gNum)}; border: 1px solid ${getTempColor(w5gNum)}40; border-radius: 10px; padding: 12px 14px;`
                    }, [
                        E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); display: flex; justify-content: space-between; align-items: center;' }, [
                            E('span', {}, '🚀 5G 高频射频芯片'),
                            E('span', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted);' }, 'phy1 (MT7976)')
                        ]),
                        E('div', {
                            'id': 'val-w5g-temp',
                            'style': `font-size: 24px; font-weight: 800; color: ${getTempColor(w5gNum)}; margin: 6px 0 4px 0; font-family: monospace;`
                        }, `${w5gTemp}°C`),
                        E('div', { 'style': 'background: rgba(0,0,0,0.06); height: 6px; border-radius: 3px; overflow: hidden; margin-top: 6px;' }, [
                            E('div', {
                                'id': 'bar-w5g-temp',
                                'style': `width: ${Math.min(100, Math.max(10, w5gNum)) % 100}%; height: 100%; background: ${getTempColor(w5gNum)}; transition: width 0.4s ease;`
                            })
                        ]),
                        E('div', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted); margin-top: 5px; display: flex; justify-content: space-between;' }, [
                            E('span', {}, '0°C'),
                            E('span', {}, '160MHz 满血温区'),
                            E('span', {}, '100°C')
                        ])
                    ])
                ]),

                // Health advice box
                E('div', {
                    'id': 'temp-status-desc-box',
                    'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 12.5px; color: var(--cw-text-main); line-height: 1.6;'
                }, [
                    E('div', { 'id': 'temp-status-desc-text', 'style': 'font-weight: 600; margin-bottom: 4px;' }, statusDesc),
                    E('div', { 'style': 'font-size: 11.5px; color: var(--cw-text-muted);' }, '💡 科普小贴士：Wi-Fi 路由器各芯片（CPU及射频）在 50°C~75°C 区间均属于完全正常的合理工作温度。若置于封闭弱电箱，请尽量保持机身四周通风。')
                ]),

                // Action buttons
                E('div', { 'style': 'display: flex; justify-content: flex-end; gap: 10px; align-items: center;' }, [
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'background: var(--cw-chip-bg); color: var(--cw-chip-text); border: 1px solid var(--cw-chip-border); padding: 7px 14px; border-radius: 6px; font-size: 12.5px; cursor: pointer; font-weight: 600; display: flex; align-items: center; gap: 4px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在测温...';
                            callGetTemperature().then(tRes => {
                                btn.disabled = false;
                                btn.innerText = '🔄 实时刷新';
                                const d = (tRes && tRes.result) ? tRes.result : (tRes || {});
                                const cT = d.cpu_temp || '未知';
                                const w24T = d.wifi_24g_temp || '未知';
                                const w5gT = d.wifi_5g_temp || '未知';
                                const cN = parseFloat(cT) || 0;
                                const w24N = parseFloat(w24T) || 0;
                                const w5gN = parseFloat(w5gT) || 0;

                                const elCpu = card.querySelector('#val-cpu-temp');
                                const elW24 = card.querySelector('#val-w24-temp');
                                const elW5g = card.querySelector('#val-w5g-temp');
                                const barCpu = card.querySelector('#bar-cpu-temp');
                                const barW24 = card.querySelector('#bar-w24-temp');
                                const barW5g = card.querySelector('#bar-w5g-temp');
                                const boxCpu = card.querySelector('#box-cpu-temp');
                                const boxW24 = card.querySelector('#box-w24-temp');
                                const boxW5g = card.querySelector('#box-w5g-temp');
                                const descEl = card.querySelector('#temp-status-desc-text');
                                const badgeEl = card.querySelector('#temp-status-badge');

                                if (elCpu) { elCpu.innerText = `${cT}°C`; elCpu.style.color = getTempColor(cN); }
                                if (elW24) { elW24.innerText = `${w24T}°C`; elW24.style.color = getTempColor(w24N); }
                                if (elW5g) { elW5g.innerText = `${w5gT}°C`; elW5g.style.color = getTempColor(w5gN); }
                                if (barCpu) { barCpu.style.width = `${Math.min(100, Math.max(10, cN))}%`; barCpu.style.background = getTempColor(cN); }
                                if (barW24) { barW24.style.width = `${Math.min(100, Math.max(10, w24N))}%`; barW24.style.background = getTempColor(w24N); }
                                if (barW5g) { barW5g.style.width = `${Math.min(100, Math.max(10, w5gN))}%`; barW5g.style.background = getTempColor(w5gN); }
                                if (boxCpu) { boxCpu.style.background = getTempBg(cN); boxCpu.style.borderColor = `${getTempColor(cN)}40`; }
                                if (boxW24) { boxW24.style.background = getTempBg(w24N); boxW24.style.borderColor = `${getTempColor(w24N)}40`; }
                                if (boxW5g) { boxW5g.style.background = getTempBg(w5gN); boxW5g.style.borderColor = `${getTempColor(w5gN)}40`; }
                                if (descEl && d.status_desc) descEl.innerText = d.status_desc;
                                if (badgeEl) {
                                    if (d.thermal_status === 'critical') {
                                        badgeEl.innerText = '🔴 过热警报 · 建议降温';
                                        badgeEl.style.color = '#dc2626';
                                        badgeEl.style.background = 'rgba(239, 68, 68, 0.15)';
                                        card.style.borderColor = '#ef4444';
                                    } else if (d.thermal_status === 'warm') {
                                        badgeEl.innerText = '🟡 温度偏高 · 负载较大';
                                        badgeEl.style.color = '#d97706';
                                        badgeEl.style.background = 'rgba(245, 158, 11, 0.15)';
                                        card.style.borderColor = '#f59e0b';
                                    } else {
                                        badgeEl.innerText = '🟢 散热良好 · 状态正常';
                                        badgeEl.style.color = '#059669';
                                        badgeEl.style.background = 'rgba(16, 185, 129, 0.12)';
                                        card.style.borderColor = '#10b981';
                                    }
                                }
                            }).catch(() => {
                                btn.disabled = false;
                                btn.innerText = '🔄 实时刷新';
                            });
                        }
                    }, '🔄 实时刷新'),
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; font-size: 12.5px; cursor: pointer;',
                        'click': function() { card.remove(); }
                    }, '收起')
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendInterfaceTrafficCard(data) {
            const res = Array.isArray(data) ? { interfaces: data } : ((data && data.interfaces) ? data : ((data && data.result) ? data.result : {}));
            let ifaces = res.interfaces || [];
            let wan = res.wan || {};
            let lan = res.lan || {};

            let refreshTimer = null;
            let isAutoPolling = true;

            function renderTrafficRows(items) {
                return items.map(function(item) {
                    let roleIcon = '🔌';
                    let roleColor = 'var(--cw-text-muted)';
                    if (item.role === 'wan') { roleIcon = '🌐'; roleColor = '#0284c7'; }
                    else if (item.role === 'lan') { roleIcon = '🏠'; roleColor = '#10b981'; }
                    else if (item.role === 'wifi5g') { roleIcon = '📶'; roleColor = '#8b5cf6'; }
                    else if (item.role === 'wifi2g') { roleIcon = '📶'; roleColor = '#f59e0b'; }
                    else if (item.role === 'mesh') { roleIcon = '🕸️'; roleColor = '#06b6d4'; }
                    else if (item.role === 'vpn') { roleIcon = '🛡️'; roleColor = '#ec4899'; }
                    else if (item.role === 'switch') { roleIcon = '🔀'; roleColor = '#64748b'; }

                    const totalErrors = (item.rx_dropped || 0) + (item.tx_dropped || 0) + (item.rx_errors || 0) + (item.tx_errors || 0);
                    const hasLoss = totalErrors > 0;
                    const lossText = hasLoss ? `⚠️ 丢包/异常: ${totalErrors}` : '正常 (0 丢错)';
                    const lossColor = hasLoss ? '#d97706' : 'var(--cw-text-muted)';

                    return E('tr', { 'style': 'border-bottom: 1px solid var(--cw-border); transition: background 0.2s;' }, [
                        E('td', { 'style': 'padding: 8px 12px;' }, [
                            E('div', { 'style': 'font-weight: 700; color: var(--cw-text-main); display: flex; align-items: center; gap: 6px;' }, [
                                E('span', {}, roleIcon),
                                E('span', { 'style': 'font-family: monospace; font-size: 13px;' }, item.name)
                            ]),
                            E('div', { 'style': `font-size: 11px; color: ${roleColor}; margin-top: 2px;` }, item.label)
                        ]),
                        E('td', { 'style': 'padding: 8px 12px;' }, [
                            E('span', { 'style': 'font-family: monospace; font-weight: 700; color: #0284c7;' }, item.rx_rate_fmt || '0 B/s')
                        ]),
                        E('td', { 'style': 'padding: 8px 12px;' }, [
                            E('span', { 'style': 'font-family: monospace; font-weight: 700; color: #10b981;' }, item.tx_rate_fmt || '0 B/s')
                        ]),
                        E('td', { 'style': 'padding: 8px 12px; color: var(--cw-text-muted); font-size: 11.5px;' }, [
                            E('span', {}, `↓ ${item.rx_bytes_fmt || '0 B'}`),
                            E('span', { 'style': 'margin: 0 4px; opacity: 0.5;' }, '/'),
                            E('span', {}, `↑ ${item.tx_bytes_fmt || '0 B'}`)
                        ]),
                        E('td', { 'style': 'padding: 8px 12px; text-align: right;' }, [
                            E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted);' }, `${item.rx_packets || 0} / ${item.tx_packets || 0} pkts`),
                            E('div', { 'style': `font-size: 10.5px; color: ${lossColor}; margin-top: 2px;` }, lossText)
                        ])
                    ]);
                });
            }

            const card = E('div', {
                'class': 'interface-traffic-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow); transition: all 0.3s;'
            }, [
                // Header
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid var(--cw-border); padding-bottom: 10px; flex-wrap: wrap; gap: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 20px;' }, '⚡'),
                        E('span', {}, '网络接口上下行实时流速与流量遥测')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 6px; align-items: center;' }, [
                        E('span', {
                            'class': 'traffic-interval-badge',
                            'style': 'background: rgba(2, 132, 199, 0.12); color: #0284c7; padding: 3px 10px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid rgba(2, 132, 199, 0.3);'
                        }, `⏱️ 采样周期: ${res.interval_sec || '0.00'}s`),
                        E('span', { 'class': 'traffic-iface-count-badge', 'style': 'background: var(--cw-chip-bg); color: var(--cw-chip-text); padding: 3px 8px; border-radius: 12px; font-size: 11px; font-weight: 600;' }, `${ifaces.length} 个活跃接口`)
                    ])
                ]),

                // Top WAN & LAN Instantaneous Throughput Summary HUD
                E('div', {
                    'class': 'traffic-hud-grid',
                    'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 12px; margin-bottom: 16px;'
                }, [
                    // WAN HUD Box
                    E('div', {
                        'class': 'traffic-wan-box',
                        'style': 'background: rgba(2, 132, 199, 0.06); border: 1px solid rgba(2, 132, 199, 0.25); border-radius: 10px; padding: 12px 14px;'
                    }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #0284c7; display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;' }, [
                            E('span', {}, `🌐 广域网外网 (WAN · ${wan.name || 'eth1'})`),
                            E('span', { 'class': 'traffic-wan-total', 'style': 'font-size: 11px; color: var(--cw-text-muted);' }, `累计: ↓${wan.rx_bytes_fmt || '0 B'} | ↑${wan.tx_bytes_fmt || '0 B'}`)
                        ]),
                        E('div', { 'style': 'display: flex; justify-content: space-between; align-items: baseline; margin: 4px 0;' }, [
                            E('div', {}, [
                                E('span', { 'style': 'font-size: 11px; color: var(--cw-text-muted); display: block;' }, '实时下载流速'),
                                E('span', { 'class': 'traffic-wan-rx', 'style': 'font-size: 20px; font-weight: 800; color: #0284c7; font-family: monospace;' }, `↓ ${wan.rx_rate_fmt || '0 B/s'}`)
                            ]),
                            E('div', { 'style': 'text-align: right;' }, [
                                E('span', { 'style': 'font-size: 11px; color: var(--cw-text-muted); display: block;' }, '实时上传流速'),
                                E('span', { 'class': 'traffic-wan-tx', 'style': 'font-size: 20px; font-weight: 800; color: #10b981; font-family: monospace;' }, `↑ ${wan.tx_rate_fmt || '0 B/s'}`)
                            ])
                        ])
                    ]),

                    // LAN HUD Box
                    E('div', {
                        'class': 'traffic-lan-box',
                        'style': 'background: rgba(16, 185, 129, 0.06); border: 1px solid rgba(16, 185, 129, 0.25); border-radius: 10px; padding: 12px 14px;'
                    }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #059669; display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px;' }, [
                            E('span', {}, `🏠 局域网总线 (LAN · ${lan.name || 'br-lan'})`),
                            E('span', { 'class': 'traffic-lan-total', 'style': 'font-size: 11px; color: var(--cw-text-muted);' }, `累计: ↓${lan.tx_bytes_fmt || '0 B'} | ↑${lan.rx_bytes_fmt || '0 B'}`)
                        ]),
                        E('div', { 'style': 'display: flex; justify-content: space-between; align-items: baseline; margin: 4px 0;' }, [
                            E('div', {}, [
                                E('span', { 'style': 'font-size: 11px; color: var(--cw-text-muted); display: block;' }, '客户端下载流速 (LAN TX)'),
                                E('span', { 'class': 'traffic-lan-rx', 'style': 'font-size: 20px; font-weight: 800; color: #0284c7; font-family: monospace;' }, `↓ ${lan.tx_rate_fmt || '0 B/s'}`)
                            ]),
                            E('div', { 'style': 'text-align: right;' }, [
                                E('span', { 'style': 'font-size: 11px; color: var(--cw-text-muted); display: block;' }, '客户端上传流速 (LAN RX)'),
                                E('span', { 'class': 'traffic-lan-tx', 'style': 'font-size: 20px; font-weight: 800; color: #10b981; font-family: monospace;' }, `↑ ${lan.rx_rate_fmt || '0 B/s'}`)
                            ])
                        ])
                    ])
                ]),

                // Interfaces Table Container
                E('div', {
                    'class': 'traffic-table-wrapper',
                    'style': 'overflow-x: auto; border: 1px solid var(--cw-border); border-radius: 8px; margin-bottom: 14px;'
                }, [
                    E('table', {
                        'class': 'traffic-table',
                        'style': 'width: 100%; border-collapse: collapse; font-size: 12px; text-align: left;'
                    }, [
                        E('thead', { 'style': 'background: var(--cw-bg-secondary); border-bottom: 1px solid var(--cw-border); color: var(--cw-text-muted); font-weight: 600;' }, [
                            E('tr', {}, [
                                E('th', { 'style': 'padding: 8px 12px;' }, '网络接口与角色'),
                                E('th', { 'style': 'padding: 8px 12px;' }, '接口接收速率 (RX)'),
                                E('th', { 'style': 'padding: 8px 12px;' }, '接口发送速率 (TX)'),
                                E('th', { 'style': 'padding: 8px 12px;' }, '累计接收 / 发送流量'),
                                E('th', { 'style': 'padding: 8px 12px; text-align: right;' }, '收发包数 / 异常')
                            ])
                        ]),
                        E('tbody', { 'class': 'traffic-tbody' }, renderTrafficRows(ifaces))
                    ])
                ]),

                // Footer Controls
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--cw-border); padding-top: 12px; flex-wrap: wrap; gap: 8px;' }, [
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('button', {
                            'class': 'btn cbi-button cbi-button-apply btn-traffic-refresh',
                            'style': 'background: #0284c7; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;',
                            'click': function(ev) {
                                refreshTrafficData(ev.target);
                            }
                        }, '🔄 立即刷新'),
                        E('button', {
                            'class': 'btn cbi-button btn-traffic-autopoll',
                            'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                            'click': function(ev) {
                                toggleAutoPoll(ev.target);
                            }
                        }, '⏱️ 自动刷新: 开启 (3s)')
                    ]),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                        'click': function() {
                            if (refreshTimer) clearInterval(refreshTimer);
                            card.remove();
                        }
                    }, '收起')
                ])
            ]);

            function updateTrafficDOM(trf) {
                if (!trf || !card.isConnected) return;
                const newWan = trf.wan || {};
                const newLan = trf.lan || {};
                const newIfaces = trf.interfaces || [];

                const bInterval = card.querySelector('.traffic-interval-badge');
                if (bInterval) bInterval.innerText = `⏱️ 采样周期: ${trf.interval_sec || '0.00'}s`;

                const bCount = card.querySelector('.traffic-iface-count-badge');
                if (bCount) bCount.innerText = `${newIfaces.length} 个活跃接口`;

                const wRx = card.querySelector('.traffic-wan-rx');
                if (wRx) wRx.innerText = `↓ ${newWan.rx_rate_fmt || '0 B/s'}`;

                const wTx = card.querySelector('.traffic-wan-tx');
                if (wTx) wTx.innerText = `↑ ${newWan.tx_rate_fmt || '0 B/s'}`;

                const wTot = card.querySelector('.traffic-wan-total');
                if (wTot) wTot.innerText = `累计: ↓${newWan.rx_bytes_fmt || '0 B'} | ↑${newWan.tx_bytes_fmt || '0 B'}`;

                const lRx = card.querySelector('.traffic-lan-rx');
                if (lRx) lRx.innerText = `↓ ${newLan.tx_rate_fmt || '0 B/s'}`;

                const lTx = card.querySelector('.traffic-lan-tx');
                if (lTx) lTx.innerText = `↑ ${newLan.rx_rate_fmt || '0 B/s'}`;

                const lTot = card.querySelector('.traffic-lan-total');
                if (lTot) lTot.innerText = `累计: ↓${newLan.tx_bytes_fmt || '0 B'} | ↑${newLan.rx_bytes_fmt || '0 B'}`;

                const tbody = card.querySelector('.traffic-tbody');
                if (tbody) {
                    tbody.innerHTML = '';
                    const newRows = renderTrafficRows(newIfaces);
                    newRows.forEach(function(row) { tbody.appendChild(row); });
                }
            }

            function refreshTrafficData(btn) {
                if (btn) { btn.disabled = true; btn.innerText = '⏳ 采集中...'; }
                callGetInterfaceTraffic().then(function(newTrf) {
                    if (btn) { btn.disabled = false; btn.innerText = '🔄 立即刷新'; }
                    updateTrafficDOM(newTrf);
                }).catch(function() {
                    if (btn) { btn.disabled = false; btn.innerText = '🔄 立即刷新'; }
                });
            }

            function toggleAutoPoll(btn) {
                isAutoPolling = !isAutoPolling;
                if (isAutoPolling) {
                    btn.innerText = '⏱️ 自动刷新: 开启 (3s)';
                    btn.style.color = 'var(--cw-text-main)';
                } else {
                    btn.innerText = '⏸️ 自动刷新: 已暂停';
                    btn.style.color = 'var(--cw-text-muted)';
                }
            }

            refreshTimer = setInterval(function() {
                if (!card.isConnected) {
                    if (refreshTimer) clearInterval(refreshTimer);
                    refreshTimer = null;
                    return;
                }
                if (!isAutoPolling) return;
                callGetInterfaceTraffic().then(function(newTrf) {
                    updateTrafficDOM(newTrf);
                }).catch(function() {});
            }, 3000);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendNetworkOverviewCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            const ifaces = res.interfaces || [];
            const vlans = res.vlans || [];
            const leases = res.dhcp_leases || [];
            const statics = res.static_hosts || [];
            const fwds = res.port_forwards || [];
            const routes = res.routes || [];

            const card = E('div', {
                'class': 'network-overview-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px; flex-wrap: wrap; gap: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', {}, '🌐'),
                        E('span', {}, '路由器网络全景概览（接口 · VLAN · DHCP · 端口转发 · 路由）')
                    ]),
                    E('span', { 'style': `font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; ${res.vlan_filtering ? 'background: rgba(22,163,74,0.12); color: #16a34a;' : 'background: var(--cw-bg-secondary); color: var(--cw-text-muted);'}` },
                        `DSA VLAN 过滤: ${res.vlan_filtering ? '已开启' : '未开启'} · 网桥端口: ${(res.bridge_ports || []).join(', ') || '-'}`)
                ]),
                E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px; margin-bottom: 12px;' }, [
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px;' }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #0284c7; margin-bottom: 6px;' }, `🔌 三层接口 (${ifaces.length})`),
                        E('div', { 'style': 'display: flex; flex-direction: column; gap: 4px; font-size: 11.5px;' },
                            ifaces.map(i => E('div', { 'style': 'display: flex; justify-content: space-between; gap: 6px;' }, [
                                E('span', { 'style': 'font-family: monospace; font-weight: 600;' }, `${i.up ? '🟢' : '🔴'} ${i.name} (${i.proto})`),
                                E('span', { 'style': 'font-family: monospace; color: var(--cw-text-muted);' }, i.ipv4 || i.device || '-')
                            ])))
                    ]),
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px;' }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #7c3aed; margin-bottom: 6px;' }, `🏷️ DSA VLAN 划分 (${vlans.length})`),
                        vlans.length > 0
                            ? E('div', { 'style': 'display: flex; flex-direction: column; gap: 4px; font-size: 11.5px;' },
                                vlans.map(v => E('div', { 'style': 'display: flex; justify-content: space-between; gap: 6px;' }, [
                                    E('span', { 'style': 'font-family: monospace; font-weight: 600;' }, `VLAN ${v.vlan} (${v.interface || v.device})`),
                                    E('span', { 'style': 'font-family: monospace; color: var(--cw-text-muted);' }, `${(v.ports || []).join(', ')} · ${v.ipaddr || '-'}`)
                                ])))
                            : E('div', { 'style': 'font-size: 11.5px; color: var(--cw-text-muted);' }, '当前未划分额外 VLAN，br-lan 处于普通桥接模式。')
                    ])
                ]),
                E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 10px;' }, [
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px;' }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #059669; margin-bottom: 6px;' }, `📌 DHCP 静态绑定 (${statics.length}) · 在线租约 (${leases.length})`),
                        statics.length > 0
                            ? E('div', { 'style': 'display: flex; flex-direction: column; gap: 3px; font-size: 11.5px;' },
                                statics.slice(0, 6).map(h => E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                    E('span', { 'style': 'font-weight: 600;' }, `${h.name || 'host'} (${h.mac})`),
                                    E('span', { 'style': 'font-family: monospace; color: #059669;' }, h.ip)
                                ])))
                            : E('div', { 'style': 'font-size: 11.5px; color: var(--cw-text-muted);' }, '暂无静态 IP 绑定。')
                    ]),
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px;' }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: #ea580c; margin-bottom: 6px;' }, `🔀 端口转发 (${fwds.length}) · 路由 (${routes.length})`),
                        fwds.length > 0
                            ? E('div', { 'style': 'display: flex; flex-direction: column; gap: 3px; font-size: 11.5px;' },
                                fwds.slice(0, 6).map(f => E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                                    E('span', {}, `${f.enabled ? '🟢' : '⚪'} ${f.name} (${f.proto})`),
                                    E('span', { 'style': 'font-family: monospace;' }, `:${f.src_dport} -> ${f.dest_ip}:${f.dest_port}`)
                                ])))
                            : E('div', { 'style': 'font-size: 11.5px; color: var(--cw-text-muted);' }, '暂无端口转发规则。')
                    ])
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendVlanProposalCard(param) {
            const action = param.action || 'create';
            const vid = param.vlan_id || '10';
            const name = param.name || ('vlan' + vid);
            const ports = param.ports || 'lan3:u';
            const ipaddr = param.ipaddr || '';
            const netmask = param.netmask || '255.255.255.0';
            const enableDhcp = param.enable_dhcp !== '0' ? '1' : '0';
            const zone = param.zone || 'isolated';

            const card = E('div', {
                'class': 'proposal-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #7c3aed; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #7c3aed; margin-bottom: 8px;' },
                    action === 'delete' ? `🗑️ 确认删除 DSA VLAN ${vid} (${name})` : `🏷️ 确认创建 DSA VLAN ${vid} (${name})`),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-main); margin-bottom: 10px; line-height: 1.5;' },
                    param.explanation || '将在 br-lan DSA 网桥上配置 VLAN 并自动同步接口、DHCP 与防火墙策略（已自动保留 VLAN 1 防止管理网段断连）。'),
                action !== 'delete' ? E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px; font-size: 12px; font-family: monospace; margin-bottom: 12px;' }, [
                    E('div', {}, `VLAN ID: ${vid} | 接口: ${name} (br-lan.${vid})`),
                    E('div', {}, `绑定端口: ${ports} | 防火墙策略: ${zone === 'isolated' ? 'isolated (仅上网，与主LAN隔离)' : 'lan (与主网互通)'}`),
                    E('div', {}, `网关 IP: ${ipaddr || '自动分配'} / ${netmask} | DHCP: ${enableDhcp === '1' ? '开启' : '关闭'}`)
                ]) : '',
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #7c3aed; color: #fff; border: none; padding: 7px 16px; border-radius: 6px; cursor: pointer; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在应用 VLAN 配置...';
                            callApplyVlanConfig(action, String(vid), name, ports, ipaddr, netmask, enableDhcp, zone).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `✅ ${res.message}`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '重试执行';
                                    appendMessage('assistant', `❌ VLAN 配置失败：${(res && res.message) || '未知错误'}`);
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '重试执行';
                                appendMessage('assistant', `❌ VLAN 请求异常：${err.message}`);
                            });
                        }
                    }, '✅ 确认并应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; cursor: pointer;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendDhcpStaticProposalCard(param) {
            const action = param.action || 'add';
            const card = E('div', {
                'class': 'proposal-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #059669; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #059669; margin-bottom: 8px;' },
                    action === 'delete' ? '🗑️ 确认删除 DHCP 静态绑定' : '📌 确认添加 DHCP 静态 IP 绑定'),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-main); margin-bottom: 10px;' }, param.explanation || ''),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 8px 12px; font-size: 12px; font-family: monospace; margin-bottom: 12px;' },
                    `设备名: ${param.name || '-'} | MAC: ${param.mac || '-'} | 固定 IP: ${param.ip || '-'}`),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #059669; color: #fff; border: none; padding: 7px 16px; border-radius: 6px; cursor: pointer; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            callApplyDhcpStatic(action, param.name || '', param.mac || '', param.ip || '').then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 已生效';
                                    appendMessage('assistant', `✅ ${res.message}`);
                                } else {
                                    btn.disabled = false;
                                    appendMessage('assistant', `❌ 绑定失败：${(res && res.message) || '未知错误'}`);
                                }
                            });
                        }
                    }, '✅ 确认并应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; cursor: pointer;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendPortForwardProposalCard(param) {
            const action = param.action || 'add';
            const card = E('div', {
                'class': 'proposal-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #ea580c; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #ea580c; margin-bottom: 8px;' },
                    action === 'delete' ? '🗑️ 确认删除防火墙端口转发' : '🔀 确认添加防火墙端口转发 (DNAT)'),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-main); margin-bottom: 10px;' }, param.explanation || ''),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 8px 12px; font-size: 12px; font-family: monospace; margin-bottom: 12px;' },
                    `规则: ${param.name || '-'} | 协议: ${param.proto || 'tcp udp'} | WAN:${param.src_dport || '-'} -> ${param.dest_ip || '-'}:${param.dest_port || param.src_dport || '-'}`),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #ea580c; color: #fff; border: none; padding: 7px 16px; border-radius: 6px; cursor: pointer; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            callApplyPortForward(action, param.name || '', param.proto || 'tcp udp', String(param.src_dport || ''), param.dest_ip || '', String(param.dest_port || '')).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `✅ ${res.message}`);
                                } else {
                                    btn.disabled = false;
                                    appendMessage('assistant', `❌ 端口转发配置失败：${(res && res.message) || '未知错误'}`);
                                }
                            });
                        }
                    }, '✅ 确认并应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; cursor: pointer;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendApkListCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            const pkgs = res.packages || [];
            const freeMb = res.free_mb !== undefined ? res.free_mb : '?';
            let filterText = '';
            let onlyInstalled = false;

            const listContainer = E('div', { 'style': 'max-height: 360px; overflow-y: auto; display: flex; flex-direction: column; gap: 6px;' });

            function renderRows() {
                while (listContainer.firstChild) listContainer.removeChild(listContainer.firstChild);
                const q = filterText.trim().toLowerCase();
                const filtered = pkgs.filter(p => {
                    if (onlyInstalled && !p.installed) return false;
                    if (!q) return true;
                    return (p.name && p.name.toLowerCase().includes(q)) ||
                           (p.description && p.description.toLowerCase().includes(q));
                });

                if (filtered.length === 0) {
                    listContainer.appendChild(E('div', { 'style': 'font-size: 12.5px; color: var(--cw-text-muted); padding: 8px 0;' },
                        pkgs.length === 0 ? '未查询到匹配的软件包，可尝试先执行 apk update 更新软件源索引。' : '没有符合筛选条件的应用。'));
                    return;
                }

                filtered.forEach(p => {
                    listContainer.appendChild(E('div', { 'style': 'display: flex; justify-content: space-between; align-items: flex-start; padding: 8px 10px; background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; font-size: 12px; gap: 10px;' }, [
                        E('div', { 'style': 'min-width: 0; flex: 1;' }, [
                            E('div', { 'style': 'display: flex; align-items: center; gap: 6px; flex-wrap: wrap;' }, [
                                E('span', { 'style': 'font-family: monospace; font-weight: 700; color: var(--cw-text-main);' }, p.name),
                                E('span', { 'style': 'font-size: 10.5px; color: var(--cw-text-muted);' }, `${p.version || ''} (${p.arch || ''})`),
                                p.installed ? E('span', { 'style': 'font-size: 10px; font-weight: 600; padding: 1px 6px; border-radius: 999px; background: rgba(22,163,74,0.12); color: #16a34a;' }, '已安装') : ''
                            ]),
                            p.description ? E('div', { 'style': 'font-size: 11.5px; color: var(--cw-text-sub); margin-top: 3px; line-height: 1.4;' }, p.description) : ''
                        ]),
                        E('button', {
                            'class': 'btn cbi-button',
                            'type': 'button',
                            'style': `padding: 3px 10px; font-size: 11px; border-radius: 6px; cursor: pointer; flex-shrink: 0; border: 1px solid ${p.installed ? '#fca5a5' : '#93c5fd'}; background: ${p.installed ? 'rgba(220,38,38,0.08)' : 'rgba(2,132,199,0.08)'}; color: ${p.installed ? '#dc2626' : '#0284c7'}; font-weight: 600;`,
                            'click': function() {
                                appendApkProposalCard({
                                    action: p.installed ? 'remove' : 'install',
                                    package: p.name,
                                    explanation: p.description || (p.installed ? `卸载已安装的 ${p.name}` : `通过 apk 安装 ${p.name}`)
                                });
                            }
                        }, p.installed ? '卸载' : '安装')
                    ]));
                });
            }

            const searchInput = E('input', {
                'type': 'text',
                'placeholder': '🔍 输入关键字过滤应用名或功能简介 (如 ttyd、adguard、ddns)...',
                'style': 'flex: 1; min-width: 180px; padding: 5px 10px; font-size: 12px; border: 1px solid var(--cw-border); border-radius: 8px; background: var(--cw-bg-subtle); color: var(--cw-text-main); outline: none;',
                'input': function(e) {
                    filterText = e.target.value || '';
                    renderRows();
                }
            });

            const instBtn = E('button', {
                'type': 'button',
                'class': 'btn cbi-button',
                'style': 'padding: 5px 10px; font-size: 11.5px; border-radius: 8px; border: 1px solid var(--cw-border); background: var(--cw-bg-secondary); color: var(--cw-text-main); cursor: pointer;',
                'click': function(e) {
                    onlyInstalled = !onlyInstalled;
                    e.target.style.background = onlyInstalled ? '#16a34a' : 'var(--cw-bg-secondary)';
                    e.target.style.color = onlyInstalled ? '#fff' : 'var(--cw-text-main)';
                    renderRows();
                }
            }, '仅看已安装');

            renderRows();

            const card = E('div', {
                'class': 'apk-list-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px; flex-wrap: wrap; gap: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main);' }, `📦 OpenWrt 应用插件列表 (${pkgs.length}/${res.total_matched || pkgs.length})`),
                    E('span', { 'style': `font-size: 11.5px; font-weight: 700; padding: 2px 10px; border-radius: 999px; ${freeMb < 5 ? 'background: rgba(220,38,38,0.12); color: #dc2626;' : 'background: rgba(22,163,74,0.12); color: #16a34a;'}` }, `可用 Flash 空间: ${freeMb} MB`)
                ]),
                E('div', { 'style': 'display: flex; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; align-items: center;' }, [
                    searchInput,
                    instBtn
                ]),
                listContainer
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendApkProposalCard(param) {
            const action = param.action || 'install';
            const pkg = param.package || '';
            const cmdPreview = action === 'update' ? 'apk update'
                : (action === 'install' ? `apk add ${pkg}`
                : (action === 'remove' ? `apk del ${pkg}` : `apk upgrade ${pkg}`));
            const titleMap = {
                update: '🔄 确认更新 apk 软件源索引',
                install: `📦 确认通过 apk 安装插件 (${pkg})`,
                remove: `🗑️ 确认通过 apk 卸载插件 (${pkg})`,
                upgrade: `⬆️ 确认通过 apk 升级插件 (${pkg})`
            };
            const btnColor = action === 'remove' ? '#dc2626' : '#0284c7';

            const card = E('div', {
                'class': 'proposal-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${btnColor}; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': `font-weight: 700; font-size: 15px; color: ${btnColor}; margin-bottom: 8px;` }, titleMap[action] || titleMap.install),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-main); margin-bottom: 10px; line-height: 1.5;' }, param.explanation || ''),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 8px 12px; font-size: 12px; font-family: monospace; margin-bottom: 12px; color: var(--cw-text-main);' }, `执行命令: ${cmdPreview}`),
                E('pre', { 'class': 'apk-exec-output', 'style': 'display: none; background: #0f172a; color: #e2e8f0; border-radius: 8px; padding: 10px; font-size: 11px; max-height: 180px; overflow: auto; margin-bottom: 10px;' }),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${btnColor}; color: #fff; border: none; padding: 7px 16px; border-radius: 6px; cursor: pointer; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            const outPre = card.querySelector('.apk-exec-output');
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在执行 apk...';
                            if (typeof L !== 'undefined' && L.env) L.env.rpctimeout = 120;
                            callApplyApkPackage(action, pkg).then(res => {
                                if (outPre && res && res.output) {
                                    outPre.style.display = 'block';
                                    outPre.textContent = res.output;
                                }
                                if (res && res.success) {
                                    btn.innerText = '✅ 执行成功';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `✅ ${res.message}`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '重试执行';
                                    appendMessage('assistant', `❌ ${(res && res.message) || 'apk 执行失败'}`);
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '重试执行';
                                appendMessage('assistant', `❌ apk 请求异常：${err.message}`);
                            });
                        }
                    }, '✅ 确认执行'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; cursor: pointer;',
                        'click': function() { card.remove(); }
                    }, '取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendSecurityCheckCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            const score = res.score !== undefined ? res.score : 85;
            const level = res.level || 'safe';
            const levelText = res.level_text || '安全';
            const summary = res.summary || '';
            const wanPorts = res.wan_ports || { ssh: false, http: false, https: false };
            const items = Array.isArray(res.items) ? res.items : [];

            let scoreColor = '#16a34a';
            let scoreIcon = '🟢';
            let cardBorder = '#16a34a';
            if (level === 'warning') {
                scoreColor = '#d97706';
                scoreIcon = '🟡';
                cardBorder = '#d97706';
            } else if (level === 'danger') {
                scoreColor = '#dc2626';
                scoreIcon = '🔴';
                cardBorder = '#dc2626';
            }

            let currentSsh = !!wanPorts.ssh;
            let currentHttp = !!wanPorts.http;
            let currentHttps = !!wanPorts.https;

            const card = E('div', {
                'class': 'security-check-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${cardBorder}; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            });

            // 1. Header
            const header = E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; border-bottom: 1px solid var(--cw-border); padding-bottom: 10px;' }, [
                E('div', { 'style': 'font-weight: 700; font-size: 16px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                    E('span', { 'style': 'font-size: 20px;' }, '🛡️'),
                    E('span', {}, '路由器全方位安全体检')
                ]),
                E('div', { 'style': 'display: flex; align-items: center; gap: 10px;' }, [
                    E('div', { 'style': `font-size: 24px; font-weight: 800; color: ${scoreColor}; font-family: monospace;` }, [
                        E('span', {}, String(score)),
                        E('span', { 'style': 'font-size: 13px; font-weight: normal; color: var(--cw-text-muted);' }, ' / 100分')
                    ]),
                    E('span', { 'style': `font-size: 12px; font-weight: 600; padding: 3px 8px; border-radius: 6px; background: ${level === 'danger' ? 'rgba(220, 38, 38, 0.15)' : (level === 'warning' ? 'rgba(217, 119, 6, 0.15)' : 'rgba(22, 163, 74, 0.15)')}; color: ${scoreColor};` }, `${scoreIcon} ${levelText}`)
                ])
            ]);

            // Summary Text
            const summaryDiv = E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' }, summary);

            // 1.1 Category Weighted Score Badges (四大维度加权评分明细)
            const cats = res.categories || {};
            function getCategoryColor(score) {
                const s = (score !== undefined && score !== null) ? score : 100;
                if (s >= 90) return '#16a34a'; // 绿色 (基线通过)
                if (s >= 80) return '#22c55e'; // 浅绿 (基本良好)
                if (s >= 60) return '#d97706'; // 橙黄 (需加固)
                return '#dc2626';             // 红色 (高危)
            }
            const catRow = E('div', {
                'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-bottom: 16px;'
            }, [
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; text-align: center;' }, [
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '🛡️ 边界防御 (35%)'),
                    E('div', { 'style': `font-size: 15px; font-weight: 800; font-family: monospace; color: ${getCategoryColor(cats.boundary)};` }, `${cats.boundary ?? 100}分`)
                ]),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; text-align: center;' }, [
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '🔑 身份凭据 (30%)'),
                    E('div', { 'style': `font-size: 15px; font-weight: 800; font-family: monospace; color: ${getCategoryColor(cats.auth)};` }, `${cats.auth ?? 100}分`)
                ]),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; text-align: center;' }, [
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '📶 无线接入 (20%)'),
                    E('div', { 'style': `font-size: 15px; font-weight: 800; font-family: monospace; color: ${getCategoryColor(cats.wireless)};` }, `${cats.wireless ?? 100}分`)
                ]),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; text-align: center;' }, [
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '⚙️ 系统基础 (15%)'),
                    E('div', { 'style': `font-size: 15px; font-weight: 800; font-family: monospace; color: ${getCategoryColor(cats.system)};` }, `${cats.system ?? 100}分`)
                ])
            ]);

            // 2. WAN Management Remote Access Switch Panel
            const wanControlPanel = E('div', {
                'style': 'background: var(--cw-bg-secondary); border: 1px solid var(--cw-border); border-radius: 10px; padding: 12px 14px; margin-bottom: 16px;'
            });

            const wanHeader = E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;' }, [
                E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); display: flex; align-items: center; gap: 6px;' }, [
                    E('span', {}, '🌐'),
                    E('span', {}, 'WAN 侧远程管理开关 (SSH / Web 端口放行)')
                ]),
                E('span', { 'style': 'font-size: 11px; color: var(--cw-text-muted);' }, '点击按钮即时开关')
            ]);

            const wanTip = E('div', {
                'style': 'background: rgba(220, 38, 38, 0.06); border: 1px solid rgba(220, 38, 38, 0.2); border-radius: 6px; padding: 8px 10px; margin-bottom: 10px; font-size: 11px; line-height: 1.5; color: var(--cw-text-sub);'
            }, [
                E('div', { 'style': 'font-weight: 700; color: #dc2626; margin-bottom: 4px;' }, '⚠️ 严重安全提醒与外网端口开关指南：'),
                E('div', {}, '• 严重隐患：直接对外网开放 SSH(22)、HTTP(80)、HTTPS(443) 极易招致公网僵尸网络自动化扫描与密码爆破！'),
                E('div', {}, '• 什么时候开启：仅在出门在外、紧急需要远程排障且无 VPN 环境时【临时开启】（建议仅开 HTTPS 443，SSH 仅限密钥登录）。'),
                E('div', {}, '• 什么时候关闭：远程操作完毕后应【立即关闭】！日常居家使用务必保持关闭状态，实现公网零暴露。'),
                E('div', {}, '• 推荐替代方案：日常远程管理建议使用已内置的【内网穿透 (xfrpc)】或【WireGuard VPN】，杜绝管理面公网裸奔。')
            ]);

            const wanBtnsContainer = E('div', { 'style': 'display: flex; flex-wrap: wrap; gap: 10px;' });

            function createPortToggleBtn(portName, portNum, initialActive, onToggle) {
                let active = initialActive;
                const btn = E('button', {
                    'class': 'btn cbi-button',
                    'style': `padding: 6px 12px; border-radius: 6px; font-size: 12px; font-weight: 600; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 6px; border: 1px solid ${active ? '#16a34a' : 'var(--cw-border)'}; background: ${active ? 'rgba(22, 163, 74, 0.12)' : 'var(--cw-bg-subtle)'}; color: ${active ? '#16a34a' : 'var(--cw-text-muted)'};`,
                    'click': function() {
                        btn.disabled = true;
                        btn.innerText = '⏳ 保存中...';
                        const newState = active ? '0' : '1';
                        onToggle(newState).then(res => {
                            btn.disabled = false;
                            active = !active;
                            btn.style.border = `1px solid ${active ? '#16a34a' : 'var(--cw-border)'}`;
                            btn.style.background = active ? 'rgba(22, 163, 74, 0.12)' : 'var(--cw-bg-subtle)';
                            btn.style.color = active ? '#16a34a' : 'var(--cw-text-muted)';
                            dom.content(btn, [
                                document.createTextNode(`${active ? '🟢' : '⚪'} ${portName} (${portNum}): `),
                                E('strong', {}, active ? '外网已开启' : '外网已关闭')
                            ]);
                            appendMessage('assistant', `🛠️ **WAN 口管理端口已更新**：[${portName}] 端口 ${portNum} 当前状态为 **${active ? '放行开启 (允许外网访问)' : '安全关闭 (仅限内网访问)'}**。`);
                        }).catch(err => {
                            btn.disabled = false;
                            btn.innerText = '❌ 失败: ' + err.message;
                        });
                    }
                });
                dom.content(btn, [
                    document.createTextNode(`${active ? '🟢' : '⚪'} ${portName} (${portNum}): `),
                    E('strong', {}, active ? '外网已开启' : '外网已关闭')
                ]);
                return btn;
            }

            const sshBtn = createPortToggleBtn('SSH 管理', '22', currentSsh, function(targetState) {
                currentSsh = (targetState === '1');
                return callSetWanAccess(targetState, '', '');
            });

            const httpBtn = createPortToggleBtn('HTTP 网页', '80', currentHttp, function(targetState) {
                currentHttp = (targetState === '1');
                return callSetWanAccess('', targetState, '');
            });

            const httpsBtn = createPortToggleBtn('HTTPS 网页', '443', currentHttps, function(targetState) {
                currentHttps = (targetState === '1');
                return callSetWanAccess('', '', targetState);
            });

            wanBtnsContainer.appendChild(sshBtn);
            wanBtnsContainer.appendChild(httpBtn);
            wanBtnsContainer.appendChild(httpsBtn);

            wanControlPanel.appendChild(wanHeader);
            wanControlPanel.appendChild(wanTip);
            wanControlPanel.appendChild(wanBtnsContainer);

            // 3. Items Breakdown List
            const itemsList = E('div', { 'style': 'display: flex; flex-direction: column; gap: 8px; margin-bottom: 14px;' });

            items.forEach(it => {
                let itemColor = '#16a34a';
                let itemIcon = '🟢';
                let itemBg = 'var(--cw-bg-card)';
                let statusBadge = '安全合规';
                if (it.status === 'danger') {
                    itemColor = '#dc2626';
                    itemIcon = '🔴';
                    itemBg = 'rgba(220, 38, 38, 0.04)';
                    statusBadge = '高危隐患';
                } else if (it.status === 'warning') {
                    itemColor = '#d97706';
                    itemIcon = '🟡';
                    itemBg = 'rgba(217, 119, 6, 0.04)';
                    statusBadge = '需加固';
                } else if (it.status === 'na') {
                    itemColor = '#64748b';
                    itemIcon = '⚪';
                    itemBg = 'var(--cw-bg-subtle)';
                    statusBadge = '不适用';
                }

                const itemRow = E('div', {
                    'style': `background: ${itemBg}; border: 1px solid var(--cw-border); border-left: 4px solid ${itemColor}; border-radius: 6px; padding: 10px 12px;`
                }, [
                    E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 4px;' }, [
                        E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); display: flex; align-items: center; gap: 6px;' }, [
                            E('span', {}, itemIcon),
                            E('span', { 'style': `color: ${itemColor};` }, it.title || it.name),
                            E('span', { 'style': 'font-size: 10px; color: var(--cw-text-muted); background: var(--cw-bg-subtle); padding: 1px 5px; border-radius: 4px;' }, it.category || '')
                        ]),
                        E('span', { 'style': `font-size: 11px; font-weight: 600; color: ${itemColor};` }, statusBadge)
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-sub); margin-bottom: 4px; line-height: 1.4;' }, it.detail || ''),
                    it.suggestion ? E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); display: flex; align-items: center; gap: 4px;' }, [
                        E('strong', { 'style': 'color: var(--cw-text-sub);' }, '💡 建议：'),
                        E('span', {}, it.suggestion)
                    ]) : ''
                ]);

                itemsList.appendChild(itemRow);
            });

            // 4. Action buttons
            const actions = E('div', { 'style': 'display: flex; justify-content: flex-end; align-items: center; gap: 10px; flex-wrap: wrap;' }, [
                E('button', {
                    'class': 'btn cbi-button',
                    'style': 'background: #16a34a; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 700; display: flex; align-items: center; gap: 6px;',
                    'title': '自动关闭WAN管理端口(22/80/443)、开启强制HTTPS跳转、开启DNS防跨站重绑定保护',
                    'click': function(ev) {
                        const btn = ev.target;
                        if (!confirm('确定执行一键安全基线加固吗？\n\n将自动执行以下 3 项安全操作：\n1. 防火墙关闭 WAN 侧 22/80/443 远程管理端口（阻断公网扫描与爆破）\n2. Web 管理界面开启强制 HTTPS 加密跳转\n3. DNS 开启跨站防重绑定保护 (rebind_protection)\n\n⚠️ 风险提示：若您当前正通过外网 WAN 远程访问本路由器控制台，关闭外网端口将导致当前远程连接断开！')) {
                            return;
                        }
                        btn.disabled = true;
                        btn.innerText = '⏳ 正在执行一键加固...';
                        callApplySecurityHardening().then(res => {
                            if (!res || !res.success) {
                                btn.disabled = false;
                                btn.innerText = '🛡️ 一键加固安全基线';
                                appendMessage('assistant', `❌ **安全基线加固执行失败**：${(res && res.message) || '配置写入失败，请检查系统存储状态。'}`);
                                return;
                            }
                            appendMessage('assistant', `🛡️ **已成功执行安全基线一键加固**：\n${res.message}\n\n*(安全红线保障：未自动禁用 SSH 密码登录以防锁死，未修改 root 或 Wi-Fi 密码。)*`);
                            return callGetSecurityCheck().then(newCheck => {
                                card.remove();
                                appendSecurityCheckCard(newCheck);
                                refreshMetrics(false);
                            });
                        }).catch(err => {
                            btn.disabled = false;
                            btn.innerText = '❌ 加固失败: ' + err.message;
                        });
                    }
                }, '🛡️ 一键加固安全基线'),
                E('button', {
                    'class': 'btn cbi-button cbi-button-apply',
                    'style': 'background: #2563eb; color: #fff; border: none; padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600;',
                    'click': function(ev) {
                        const btn = ev.target;
                        btn.disabled = true;
                        btn.innerText = '⏳ 正在重新体检...';
                        callGetSecurityCheck().then(newCheck => {
                            card.remove();
                            appendSecurityCheckCard(newCheck);
                        }).catch(err => {
                            btn.disabled = false;
                            btn.innerText = '❌ 体检失败: ' + err.message;
                        });
                    }
                }, '🔄 重新体检'),
                E('button', {
                    'class': 'btn cbi-button cbi-button-reset',
                    'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-muted); border: 1px solid var(--cw-border); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                    'click': function() { card.remove(); }
                }, '收起卡片')
            ]);

            card.appendChild(header);
            card.appendChild(summaryDiv);
            card.appendChild(catRow);
            card.appendChild(wanControlPanel);
            card.appendChild(itemsList);
            card.appendChild(actions);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendWanAccessCard(data) {
            const res = (data && data.result) ? data.result : (data || {});
            let currentSsh = !!res.ssh;
            let currentHttp = !!res.http;
            let currentHttps = !!res.https;

            const card = E('div', {
                'class': 'wan-access-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            });

            const header = E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                    E('span', { 'style': 'font-size: 18px;' }, '🌐'),
                    E('span', {}, 'WAN 侧远程管理端口开关')
                ]),
                E('span', { 'style': 'font-size: 11px; color: #0284c7; font-weight: 600;' }, '远程管理策略')
            ]);

            const desc = E('div', { 'style': 'background: rgba(2, 132, 199, 0.06); border: 1px solid rgba(2, 132, 199, 0.2); border-radius: 6px; padding: 8px 10px; margin-bottom: 12px; font-size: 11px; line-height: 1.5; color: var(--cw-text-sub);' }, [
                E('div', { 'style': 'font-weight: 700; color: #0284c7; margin-bottom: 2px;' }, '💡 远程管理端口开关与开启时机指引：'),
                E('div', {}, '• 安全说明：直接对公网放行管理端口是严重安全风险，仅为了方便管理特意提供此开关。'),
                E('div', {}, '• 开启时机：仅出门在外临时需要远程紧急维护且无 VPN 时开启（建议仅开 HTTPS 443，SSH 仅限密钥登录）。'),
                E('div', {}, '• 关闭时机：远程维护完毕后应【立即关闭】；日常居家使用务必关闭，杜绝公网扫描。')
            ]);

            const btnsContainer = E('div', { 'style': 'display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 14px;' });

            function createBtn(name, port, activeState, toggleFn) {
                let state = activeState;
                const b = E('button', {
                    'class': 'btn cbi-button',
                    'style': `padding: 8px 14px; border-radius: 6px; font-size: 13px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: 1px solid ${state ? '#16a34a' : 'var(--cw-border)'}; background: ${state ? 'rgba(22, 163, 74, 0.12)' : 'var(--cw-bg-subtle)'}; color: ${state ? '#16a34a' : 'var(--cw-text-muted)'};`,
                    'click': function() {
                        b.disabled = true;
                        b.innerText = '⏳ 正在切换...';
                        const nState = state ? '0' : '1';
                        toggleFn(nState).then(() => {
                            b.disabled = false;
                            state = !state;
                            b.style.border = `1px solid ${state ? '#16a34a' : 'var(--cw-border)'}`;
                            b.style.background = state ? 'rgba(22, 163, 74, 0.12)' : 'var(--cw-bg-subtle)';
                            b.style.color = state ? '#16a34a' : 'var(--cw-text-muted)';
                            dom.content(b, [
                                document.createTextNode(`${state ? '🟢' : '⚪'} ${name} (${port}): `),
                                E('strong', {}, state ? '外网已开启' : '外网已关闭')
                            ]);
                            appendMessage('assistant', `🛠️ **已切换 WAN 口 ${name} (${port}) 状态为**：**${state ? '开启放行' : '安全关闭'}**。`);
                        }).catch(err => {
                            b.disabled = false;
                            b.innerText = '❌ 失败: ' + err.message;
                        });
                    }
                });
                dom.content(b, [
                    document.createTextNode(`${state ? '🟢' : '⚪'} ${name} (${port}): `),
                    E('strong', {}, state ? '外网已开启' : '外网已关闭')
                ]);
                return b;
            }

            btnsContainer.appendChild(createBtn('SSH 管理', '22', currentSsh, s => { currentSsh = (s === '1'); return callSetWanAccess(s, '', ''); }));
            btnsContainer.appendChild(createBtn('HTTP 网页', '80', currentHttp, s => { currentHttp = (s === '1'); return callSetWanAccess('', s, ''); }));
            btnsContainer.appendChild(createBtn('HTTPS 网页', '443', currentHttps, s => { currentHttps = (s === '1'); return callSetWanAccess('', '', s); }));

            const foot = E('div', { 'style': 'display: flex; justify-content: flex-end;' }, [
                E('button', {
                    'class': 'btn cbi-button cbi-button-reset',
                    'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-muted); border: 1px solid var(--cw-border); padding: 5px 12px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                    'click': function() { card.remove(); }
                }, '收起卡片')
            ]);

            card.appendChild(header);
            card.appendChild(desc);
            card.appendChild(btnsContainer);
            card.appendChild(foot);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendWanAccessConfirmCard(param) {
            const p = param || {};
            const changes = [];
            if (p.ssh === '0' || p.ssh === '1') changes.push({ label: 'SSH 管理端口 (22/tcp)', val: p.ssh === '1' ? '开启公网放行 (高危)' : '关闭公网放行 (安全)' });
            if (p.http === '0' || p.http === '1') changes.push({ label: 'HTTP 网页管理端口 (80/tcp)', val: p.http === '1' ? '开启公网放行 (高危)' : '关闭公网放行 (安全)' });
            if (p.https === '0' || p.https === '1') changes.push({ label: 'HTTPS 网页管理端口 (443/tcp)', val: p.https === '1' ? '开启公网放行 (注意风险)' : '关闭公网放行 (安全)' });

            const hasEnable = (p.ssh === '1' || p.http === '1' || p.https === '1');
            const card = E('div', {
                'class': 'wan-access-confirm-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${hasEnable ? '#d97706' : '#0284c7'}; border-radius: 12px; padding: 16px 18px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, hasEnable ? '⚠️' : '🛡️'),
                        E('span', {}, 'WAN 侧远程管理端口变更确认')
                    ]),
                    E('span', { 'style': 'font-size: 11px; color: #d97706; font-weight: 700;' }, '需用户确认')
                ]),
                E('div', { 'style': 'font-size: 12.5px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' },
                    hasEnable
                        ? '注意：直接对公网放行 WAN 管理端口存在被扫描和爆破风险。请确认后点击下方按钮执行生效。'
                        : '确认按以下策略更新防火墙 WAN 侧远程管理规则并重载防火墙：'
                ),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; display: flex; flex-direction: column; gap: 6px;' },
                    changes.length > 0
                        ? changes.map(c => E('div', { 'style': 'display: flex; justify-content: space-between; font-size: 12.5px;' }, [
                            E('span', { 'style': 'color: var(--cw-text-muted);' }, c.label),
                            E('strong', { 'style': 'color: var(--cw-text-main);' }, c.val)
                        ]))
                        : [ E('div', { 'style': 'font-size: 12.5px; color: var(--cw-text-muted);' }, '未指定端口参数变更（ssh / http / https）。') ]
                ),
                E('div', { 'id': 'wan-confirm-status', 'style': 'display: none; font-size: 12.5px; padding: 8px 10px; border-radius: 6px; margin-bottom: 10px;' }),
                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'class': 'btn cbi-button',
                        'style': 'padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 12px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消 WAN 侧远程管理端口修改操作。');
                        }
                    }, '放弃取消'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${hasEnable ? '#d97706' : '#0284c7'}; color: #fff; border: none; padding: 6px 16px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 700;`,
                        'disabled': changes.length === 0 ? 'disabled' : null,
                        'click': function(ev) {
                            const btn = ev.target;
                            const statEl = card.querySelector('#wan-confirm-status');
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在应用防火墙规则...';
                            callSetWanAccess(p.ssh || '', p.http || '', p.https || '').then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 已生效';
                                    btn.style.background = '#16a34a';
                                    if (statEl) {
                                        statEl.style.display = 'block';
                                        statEl.style.background = '#f0fdf4';
                                        statEl.style.color = '#166534';
                                        statEl.textContent = res.message || 'WAN 端口规则已更新并生效';
                                    }
                                    appendMessage('assistant', `🛠️ **WAN 侧远程管理端口已更新生效**：${res.message || ''}`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '确认执行修改';
                                    if (statEl) {
                                        statEl.style.display = 'block';
                                        statEl.style.background = '#fef2f2';
                                        statEl.style.color = '#991b1b';
                                        statEl.textContent = (res && res.message) || '修改失败';
                                    }
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '确认执行修改';
                                if (statEl) {
                                    statEl.style.display = 'block';
                                    statEl.style.background = '#fef2f2';
                                    statEl.style.color = '#991b1b';
                                    statEl.textContent = '执行异常: ' + (err && err.message ? err.message : err);
                                }
                            });
                        }
                    }, '确认执行修改')
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendPortalAccessCard(param) {
            let actionText = '调整门禁设置';
            let actionColor = '#0284c7';
            let icon = '🛡️';
            let targetLabel = '目标对象：';
            let targetVal = param.mac || param.target || param.domain || '未指定';
            let impactDesc = '将更新热点门户通行规则。';

            switch (param.action) {
                case 'add_whitelist':
                case 'add':
                    actionText = '加入免认证白名单';
                    actionColor = '#0284c7';
                    icon = '🛡️';
                    targetLabel = '终端 MAC 地址：';
                    impactDesc = '加入白名单后，该终端在连接热点 WiFi 时直接放行外网，无需通过 Web 网页认证。';
                    break;
                case 'del_whitelist':
                case 'remove':
                case 'del':
                    actionText = '移出免认证白名单';
                    actionColor = '#dc2626';
                    icon = '🛡️';
                    targetLabel = '终端 MAC 地址：';
                    impactDesc = '移出白名单后，该终端连接 WiFi 将恢复强制认证页面。';
                    break;
                case 'add_blacklist':
                    actionText = '拉黑终端并即时阻断';
                    actionColor = '#dc2626';
                    icon = '🚫';
                    targetLabel = '拉黑 MAC 地址：';
                    impactDesc = '拉黑后将立即将该设备踢下线，且防火墙直接阻断其上网数据包，彻底禁止接入！';
                    break;
                case 'del_blacklist':
                    actionText = '解除终端黑名单';
                    actionColor = '#16a34a';
                    icon = '✅';
                    targetLabel = '解除 MAC 地址：';
                    impactDesc = '从黑名单中解除后，该设备可重新通过网页认证上网。';
                    break;
                case 'kick_client':
                    actionText = '强制踢下线并清除认证';
                    actionColor = '#ea580c';
                    icon = '⚡';
                    targetLabel = '下线目标 (MAC/IP)：';
                    impactDesc = '执行后该设备将被立即踢掉，所有活跃 TCP 会话全部中断，必须重新登录网页认证。';
                    break;
                case 'add_domain':
                    actionText = '放行免认证信任域名';
                    actionColor = '#8b5cf6';
                    icon = '🌐';
                    targetLabel = '放行域名：';
                    impactDesc = '放行后所有连接热点的设备在认证前即可免登录直接访问该域名及其子域。';
                    break;
                case 'del_domain':
                    actionText = '取消域名免认证放行';
                    actionColor = '#dc2626';
                    icon = '🌐';
                    targetLabel = '移除域名：';
                    impactDesc = '取消放行后，访问该域名需先通过门户网页认证。';
                    break;
            }

            const card = E('div', {
                'class': 'portal-access-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${actionColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0f172a; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, icon),
                        E('span', {}, '门户认证 (wifidogx) 门禁操作提案')
                    ]),
                    E('span', { 'style': `background: #f1f5f9; color: ${actionColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #cbd5e1;` }, actionText)
                ]),
                E('div', { 'style': 'font-size: 13px; color: #475569; margin-bottom: 12px;' }, param.explanation || `用户请求${actionText}。`),
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'margin-bottom: 4px;' }, [
                        E('strong', {}, targetLabel),
                        E('code', { 'style': 'font-weight: 700; font-size: 14px; color: #7c3aed;' }, targetVal)
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted);' }, impactDesc)
                ]),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${actionColor}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在下发门户指令并热重载...';
                            callManagePortalAccess(param.action, param.mac || '', param.domain || '', param.target || '', '', '').then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 操作已执行生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **门户认证管理操作成功！**\n\n• **目标**：\`${targetVal}\`\n• **动作**：${actionText}\n• **结果**：${res.message || '指令已成功下发生效。'}`);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 操作失败';
                                appendMessage('assistant', `❌ 门户管理操作失败: ${err.message}`);
                            });
                        }
                    }, `✅ 确认${actionText}`),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对 [${targetVal}] 的${actionText}操作。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendPortalWhitelistCard(param) {
            appendPortalAccessCard(param);
        }

        function appendPenetrationProxyCard(param) {
            const isStopService = (param.action === 'stop_service' || param.action === 'disable_service' || 
                (param.action === 'disable' && (!param.rule_name || param.rule_name === 'common' || param.rule_name === 'service' || param.rule_name === 'all' || param.rule_name === 'xfrpc')));
            const isStartService = (param.action === 'start_service' || param.action === 'enable_service' || 
                (param.action === 'enable' && (!param.rule_name || param.rule_name === 'common' || param.rule_name === 'service' || param.rule_name === 'all' || param.rule_name === 'xfrpc')));
            const isAdd = (param.action === 'add' || param.action === 'set');
            const isDel = (param.action === 'remove' || param.action === 'del');
            const isEnable = (param.action === 'enable') && !isStartService;
            const isDisable = (param.action === 'disable') && !isStopService;

            let actionText = '管理穿透规则';
            let actionColor = '#7c3aed';
            let confirmBtnText = '✅ 确认操作';
            let icon = '🔗';

            if (isStopService) {
                actionText = '停止内网穿透服务';
                actionColor = '#dc2626';
                confirmBtnText = '🛑 确认停止内网穿透';
                icon = '🛑';
            } else if (isStartService) {
                actionText = '启动内网穿透服务';
                actionColor = '#16a34a';
                confirmBtnText = '🚀 确认启动内网穿透';
                icon = '🚀';
            } else if (isAdd) {
                actionText = '新增/修改穿透映射';
                actionColor = '#7c3aed';
                confirmBtnText = '✅ 确认添加并应用';
                icon = '➕';
            } else if (isDel) {
                actionText = '删除穿透映射规则';
                actionColor = '#dc2626';
                confirmBtnText = '🗑️ 确认删除该规则';
                icon = '🗑️';
            } else if (isEnable) {
                actionText = '启用穿透映射规则';
                actionColor = '#16a34a';
                confirmBtnText = '▶️ 确认启用规则';
                icon = '▶️';
            } else if (isDisable) {
                actionText = '停用穿透映射规则';
                actionColor = '#d97706';
                confirmBtnText = '⏸️ 确认停用规则';
                icon = '⏸️';
            }

            const card = E('div', {
                'class': 'penetration-proxy-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${actionColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0f172a; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, icon),
                        E('span', {}, isStopService || isStartService ? '内网穿透 (xfrpc) 服务控制' : '内网穿透 (xfrpc) 规则变更')
                    ]),
                    E('span', { 'style': `background: #f1f5f9; color: ${actionColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid #cbd5e1;` }, actionText)
                ]),
                E('div', { 'style': 'font-size: 13px; color: #475569; margin-bottom: 12px;' }, param.explanation || `用户请求${actionText}。`),
                isStopService ? E('div', { 'style': 'background: rgba(220, 38, 38, 0.08); border: 1px solid rgba(220, 38, 38, 0.2); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main); line-height: 1.6;' }, [
                    E('div', { 'style': 'font-weight: 700; color: #dc2626; margin-bottom: 4px;' }, '⚠️ 停止穿透服务影响说明：'),
                    E('div', {}, '• 将停止路由器上的 xfrpc 客户端守护进程，断开与远端 frps 穿透服务器的所有连接。'),
                    E('div', {}, '• 外网将无法再通过远程端口或域名访问当前路由器的管理后台及局域网映射服务。'),
                    E('div', {}, '• 现有穿透配置参数与映射规则仍将完整保留在配置中，后续可随时一键恢复启动。')
                ]) : (isStartService ? E('div', { 'style': 'background: rgba(22, 163, 74, 0.08); border: 1px solid rgba(22, 163, 74, 0.2); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main); line-height: 1.6;' }, [
                    E('div', { 'style': 'font-weight: 700; color: #16a34a; margin-bottom: 4px;' }, '💡 启动穿透服务说明：'),
                    E('div', {}, '• 重新启动路由器 xfrpc 客户端守护进程，自动连接远端 frps 服务端并建立稳定安全通道。'),
                    E('div', {}, '• 恢复所有已启用的公网端口与域名映射，允许从外网安全访问内网服务。')
                ]) : E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 12px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '规则名称：'), E('code', {}, param.rule_name || '新规则')]),
                    param.proxy_type ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '协议类型：'), E('span', { 'style': 'text-transform: uppercase; font-weight: 700;' }, param.proxy_type)]) : '',
                    param.local_port ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '本地目标：'), E('code', {}, `${param.local_ip || '127.0.0.1'}:${param.local_port}`)]) : '',
                    param.remote_port ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '公网远程端口：'), E('code', { 'style': 'color: #7c3aed; font-weight: 700;' }, param.remote_port)]) : '',
                    param.custom_domains ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '自定义域名：'), E('code', { 'style': 'color: #0284c7; font-weight: 700;' }, param.custom_domains)]) : '',
                    param.subdomain ? E('div', { 'style': 'margin-bottom: 4px;' }, [E('strong', {}, '远程子域名：'), E('code', {}, param.subdomain)]) : '',
                    (param.use_encryption || param.use_compression) ? E('div', { 'style': 'margin-top: 6px; display: flex; gap: 6px;' }, [
                        param.use_encryption ? E('span', { 'style': 'background: #e0e7ff; color: #3730a3; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;' }, '🔒 已启用传输加密') : '',
                        param.use_compression ? E('span', { 'style': 'background: #ecfdf5; color: #065f46; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: 600;' }, '🗜️ 已启用数据压缩') : ''
                    ]) : ''
                ])),
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${actionColor}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在保存配置并应用...';
                            const act = isStopService ? 'stop_service' : (isStartService ? 'start_service' : param.action);
                            callManagePenetrationProxy(
                                act,
                                param.rule_name || (isStopService || isStartService ? 'common' : ''),
                                param.proxy_type || 'tcp',
                                param.local_ip || '127.0.0.1',
                                param.local_port,
                                param.remote_port,
                                param.subdomain,
                                param.custom_domains,
                                param.use_encryption ? '1' : '0',
                                param.use_compression ? '1' : '0'
                            ).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 操作已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **内网穿透服务/规则已更新！**\n\n• **动作**：${actionText}\n• **结果**：${res.message || '服务状态已更新。'}`);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 穿透操作失败: ${err.message}`);
                            });
                        }
                    }, confirmBtnText),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对穿透服务/规则的操作。当前状态保持不变。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendWifiCard(param) {
            const bandLabel = (param.band === '2g') ? '2.4G 专属' : (param.band === '5g') ? '5G 专属' : '双频同步 (2.4G + 5G)';
            
            const card = E('div', {
                'class': 'wifi-config-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #2563eb; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #1e3a8a; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '📶'),
                        E('span', {}, 'WiFi 无线网络变更授权')
                    ]),
                    E('span', { 'style': 'background: #dbeafe; color: #1d4ed8; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, bandLabel)
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px;' }, param.explanation || '用户请求修改当前无线网络配置。'),
                
                // Form Fields
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'WiFi 名称 (SSID):'),
                        E('input', {
                            'id': 'wifi-card-ssid',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                            'value': param.ssid || ''
                        })
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'WiFi 密码 (至少8位):'),
                        E('input', {
                            'id': 'wifi-card-key',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px; font-family: monospace;',
                            'value': param.key || ''
                        })
                    ])
                ]),
                
                // Friendly Note
                E('div', {
                    'style': 'background: var(--cw-bg-subtle); border-left: 4px solid #f59e0b; padding: 8px 12px; font-size: 12px; color: #d97706; border-radius: 0 6px 6px 0; margin-bottom: 14px;'
                }, '⚠️ 提示：点击应用后无线网卡将重新广播，已连接的手机/电脑将短暂断开并需使用新密码重新连接。有线网口不受影响。'),
                
                // Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const curSsid = card.querySelector('#wifi-card-ssid').value.trim();
                            const curKey = card.querySelector('#wifi-card-key').value.trim();
                            
                            if (curKey && curKey.length < 8) {
                                alert('WiFi 密码长度不能少于 8 位！');
                                return;
                            }
                            
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在写入配置并重新发射 WiFi...';
                            
                            callSetWifiConfig(param.band || 'all', curSsid, curKey, param.enabled || '1').then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ WiFi 已生效并成功广播';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    appendMessage('assistant', `🎉 **WiFi 配置修改成功并已立即生效！**\n\n• **频段**：${bandLabel}\n• **WiFi 名称**：\`${curSsid || '保持原样'}\`\n• **WiFi 密码**：\`${curKey || '保持原样'}\`\n\n无线网卡已重新加载，请在手机或电脑的 WiFi 列表中选择新热点并连接。`);
                                } else {
                                    btn.innerText = '❌ 修改失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ WiFi 配置写入失败: ${err.message}`);
                            });
                        }
                    }, '✅ 确认并立即应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消本次 WiFi 配置变更。现有 WiFi 正常运行中。');
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendWifiRoamingCard(param) {
            const rawBand = param.band || 'all';
            const bandLabel = (rawBand === '2.4G' || rawBand === '2g') ? '2.4G 专属' : (rawBand === '5G' || rawBand === '5g') ? '5G 专属' : '双频全开 (推荐)';
            const initialMode = param.mode || 'full_kvr';
            const initialMd = param.mobility_domain || 'e1a0';
            const initialUsteer = (param.usteer_enabled !== '0');
            
            const card = E('div', {
                'class': 'wifi-roaming-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #06b6d4; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0891b2; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🔄'),
                        E('span', {}, 'Wi-Fi 802.11k/v/r 无缝漫游配置授权')
                    ]),
                    E('span', { 'style': 'background: #cffafe; color: #0e7490; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, bandLabel)
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px;' }, param.explanation || '启用 802.11k/v/r 协议栈与 usteer 智能协同，使手机/电脑在多频段或多 AP 间移动时实现 15ms 零感瞬移，彻底消除游戏丢包与语音卡顿。'),
                
                // Form Fields
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '漫游协议模式:'),
                        E('select', {
                            'id': 'roam-card-mode',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                            'change': function(ev) {
                                const mdGroup = card.querySelector('#roam-md-group');
                                if (ev.target.value === 'full_kvr') {
                                    mdGroup.style.display = 'block';
                                } else {
                                    mdGroup.style.display = 'none';
                                }
                            }
                        }, [
                            E('option', { 'value': 'full_kvr', 'selected': (initialMode === 'full_kvr' ? '' : null) }, '⚡ 满血 802.11k/v/r (15ms 瞬移破门)'),
                            E('option', { 'value': 'kv_only', 'selected': (initialMode === 'kv_only' ? '' : null) }, '🛡️ 基础 802.11k/v (老旧 IoT 设备兼容)'),
                            E('option', { 'value': 'disable', 'selected': (initialMode === 'disable' ? '' : null) }, '⛔ 关闭无缝漫游')
                        ])
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '生效频段范围:'),
                        E('select', {
                            'id': 'roam-card-band',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        }, [
                            E('option', { 'value': 'all', 'selected': (rawBand === 'all' ? '' : null) }, '双频同步全开 (2.4G + 5G 推荐)'),
                            E('option', { 'value': '5G', 'selected': (rawBand === '5G' || rawBand === '5g' ? '' : null) }, '仅 5GHz 高速频段 (5G 专属)'),
                            E('option', { 'value': '2.4G', 'selected': (rawBand === '2.4G' || rawBand === '2g' ? '' : null) }, '仅 2.4GHz 频段 (2.4G 专属)')
                        ])
                    ])
                ]),
                
                // Mobility Domain & usteer row
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {
                        'id': 'roam-md-group',
                        'style': (initialMode === 'full_kvr') ? 'display: block;' : 'display: none;'
                    }, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '802.11r 移动域 (Mobility Domain, 4位Hex):'),
                        E('input', {
                            'id': 'roam-card-md',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px; font-family: monospace;',
                            'value': initialMd,
                            'maxlength': 4
                        })
                    ]),
                    E('div', { 'style': 'display: flex; align-items: center; margin-top: 18px;' }, [
                        E('label', { 'style': 'font-size: 13px; color: var(--cw-text-main); cursor: pointer; display: flex; align-items: center; gap: 6px;' }, [
                            E('input', {
                                'id': 'roam-card-usteer',
                                'type': 'checkbox',
                                'checked': initialUsteer ? '' : null
                            }),
                            E('span', { 'style': 'font-weight: 600;' }, '联动启用 usteer 弱信号调度守护')
                        ])
                    ])
                ]),
                
                // Technical highlights note
                E('div', {
                    'style': 'background: var(--cw-bg-subtle); border-left: 4px solid #06b6d4; padding: 8px 12px; font-size: 12px; color: var(--cw-text-main); border-radius: 0 6px 6px 0; margin-bottom: 14px; line-height: 1.6;'
                }, [
                    E('div', { 'style': 'font-weight: 700; color: #0891b2; margin-bottom: 2px;' }, '💡 协议技术收益说明：'),
                    E('div', {}, '• 802.11k 邻居报告：手机主动获取周围 AP 信道表，避免全信道逐个盲扫 (由 3~5 秒盲扫缩短至 10ms)；'),
                    E('div', {}, '• 802.11v BSS 转移：路由器协同探测弱信号主动引导手机转移，告别死咬弱信号不放；'),
                    E('div', {}, '• 802.11r FT 极速破门：在 Reassoc 阶段内嵌分发 GTK 密钥搭便车，将 8 步四次握手缩减至 4 步 (15ms 瞬移开门)。')
                ]),
                
                // Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0891b2; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const curMode = card.querySelector('#roam-card-mode').value;
                            const curBand = card.querySelector('#roam-card-band').value;
                            const curMd = card.querySelector('#roam-card-md').value.trim();
                            const curUsteer = card.querySelector('#roam-card-usteer').checked ? '1' : '0';
                            
                            if (curMode === 'full_kvr' && curMd.length !== 4) {
                                alert('Mobility Domain 必须为 4 位十六进制字符（例如: e1a0）！');
                                return;
                            }
                            
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在写入漫游配置并热重载无线...';
                            
                            callSetWifiRoaming(curBand, curMode, curMd, '0', '1', curUsteer).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 漫游配置已生效';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    
                                    const modeName = (curMode === 'full_kvr') ? '满血 802.11k/v/r (15ms 极速瞬移)' : (curMode === 'kv_only') ? '基础 802.11k/v 漫游 (兼容老设备)' : '已停用漫游';
                                    appendMessage('assistant', `🎉 **Wi-Fi 无缝漫游配置已成功应用并立即生效！**\n\n• **生效频段**：${curBand === 'all' ? '双频 (2.4G + 5G)' : curBand}\n• **漫游模式**：${modeName}\n• **移动域 (Mobility Domain)**：\`${curMode === 'full_kvr' ? curMd : 'N/A'}\`\n• **usteer 智能调度守护**：${curUsteer === '1' ? '已运行并接入 BSS' : '已停用'}\n\n底层无线守护进程已完成热加载，现在携带手机在室内走动，即可体验毫秒级无缝漫游！`);
                                } else {
                                    btn.innerText = '❌ 修改失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 漫游配置写入失败: ${err.message}`);
                            });
                        }
                    }, '✅ 确认并立即应用漫游配置'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消本次 Wi-Fi 漫游配置变更。现有漫游设置保持不变。');
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendMeshConfigCard(param) {
            const initialRole = param.role || 'master';
            const initialBand = (param.band === '2.4G' || param.band === '2g') ? '2.4G' : '5G';
            const initialId = param.mesh_id || (initialBand === '2.4G' ? 'chawrt_mesh_2g' : 'chawrt_mesh_5g');
            const initialCh = param.channel || (initialBand === '2.4G' ? '6' : '44');
            const initialEnabled = (param.enabled !== '0');
            
            const card = E('div', {
                'class': 'mesh-config-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #10b981; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #059669; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '📡'),
                        E('span', {}, '802.11s 无线 Mesh 骨干网配置授权')
                    ]),
                    E('span', { 'style': 'background: #d1fae5; color: #047857; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, initialRole === 'master' ? '👑 主路由 Master' : '🛰️ 子节点 Satellite')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px;' }, param.explanation || '启用 IEEE 802.11s 国际标准无线网格骨干网，支持 6 地址纯二层透明透传与 HWMP 动态秒级自愈，彻底杜绝 NAT 割裂局域网。'),
                
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'Mesh 骨干网状态:'),
                        E('select', {
                            'id': 'mesh-card-enabled',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        }, [
                            E('option', { 'value': '1', 'selected': initialEnabled ? 'selected' : null }, '开启 (推荐)'),
                            E('option', { 'value': '0', 'selected': !initialEnabled ? 'selected' : null }, '关闭')
                        ])
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '集群节点角色:'),
                        E('select', {
                            'id': 'mesh-card-role',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        }, [
                            E('option', { 'value': 'master', 'selected': initialRole === 'master' ? 'selected' : null }, 'Master (主路由网关)'),
                            E('option', { 'value': 'satellite', 'selected': initialRole === 'satellite' ? 'selected' : null }, 'Satellite (分身子节点)')
                        ])
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '骨干回传频段:'),
                        E('select', {
                            'id': 'mesh-card-band',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                            'change': function(ev) {
                                const selectedBand = ev.target.value;
                                const chSelect = card.querySelector('#mesh-card-channel');
                                chSelect.innerHTML = '';
                                if (selectedBand === '2.4G') {
                                    chSelect.appendChild(E('option', { 'value': '6', 'selected': 'selected' }, '信道 6 (推荐 · 常用纯净信道)'));
                                    chSelect.appendChild(E('option', { 'value': '1' }, '信道 1'));
                                    chSelect.appendChild(E('option', { 'value': '11' }, '信道 11'));
                                } else {
                                    chSelect.appendChild(E('option', { 'value': '44', 'selected': 'selected' }, '信道 44 (推荐 · 常用纯净频段)'));
                                    chSelect.appendChild(E('option', { 'value': '36' }, '信道 36'));
                                    chSelect.appendChild(E('option', { 'value': '149' }, '信道 149 (高功率频段)'));
                                }
                                const idInput = card.querySelector('#mesh-card-id');
                                if (idInput.value === 'chawrt_mesh_5g' || idInput.value === 'chawrt_mesh_2g') {
                                    idInput.value = (selectedBand === '2.4G') ? 'chawrt_mesh_2g' : 'chawrt_mesh_5g';
                                }
                            }
                        }, [
                            E('option', { 'value': '5G', 'selected': initialBand === '5G' ? 'selected' : null }, '5GHz 极速回传 (推荐 · 跑满千兆带宽)'),
                            E('option', { 'value': '2.4G', 'selected': initialBand === '2.4G' ? 'selected' : null }, '2.4GHz 强力穿墙 (适用于跨多堵承重墙)')
                        ])
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '回传射频信道:'),
                        E('select', {
                            'id': 'mesh-card-channel',
                            'class': 'cbi-input-select',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        }, initialBand === '2.4G' ? [
                            E('option', { 'value': '6', 'selected': initialCh === '6' ? 'selected' : null }, '信道 6 (推荐 · 常用纯净信道)'),
                            E('option', { 'value': '1', 'selected': initialCh === '1' ? 'selected' : null }, '信道 1'),
                            E('option', { 'value': '11', 'selected': initialCh === '11' ? 'selected' : null }, '信道 11')
                        ] : [
                            E('option', { 'value': '44', 'selected': initialCh === '44' ? 'selected' : null }, '信道 44 (推荐 · 常用纯净频段)'),
                            E('option', { 'value': '36', 'selected': initialCh === '36' ? 'selected' : null }, '信道 36'),
                            E('option', { 'value': '149', 'selected': initialCh === '149' ? 'selected' : null }, '信道 149 (高功率频段)')
                        ])
                    ]),
                    E('div', { 'style': 'grid-column: span 2;' }, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'Mesh ID:'),
                        E('input', {
                            'id': 'mesh-card-id',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'value': initialId,
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        })
                    ])
                ]),
                
                // Selection rationale and guidance box
                E('div', { 'style': 'background: var(--cw-bg-secondary); border-left: 3px solid #059669; border-radius: 8px; padding: 12px 14px; margin-bottom: 14px; font-size: 12px; color: var(--cw-text-sub); line-height: 1.6;' }, [
                    E('div', { 'style': 'font-weight: 700; color: var(--cw-text-main); margin-bottom: 6px; font-size: 13px;' }, '🧭 骨干回传频段选择依据与建议：'),
                    E('div', { 'style': 'margin-bottom: 4px;' }, [
                        E('span', { 'style': 'color: #059669; font-weight: 600;' }, '🚀 5GHz 极速回传 (默认推荐 · 90% 家庭首选)：'),
                        E('span', {}, '适合隔 1 堵普通墙内或大平层。拥有 80MHz 大频宽，物理协商 1200M+，抗干扰极强，千兆宽带实测低损耗、游戏不跳 ping。')
                    ]),
                    E('div', { 'style': 'margin-bottom: 6px;' }, [
                        E('span', { 'style': 'color: #d97706; font-weight: 600;' }, '🧱 2.4GHz 强力穿墙 (远距离保底方案)：'),
                        E('span', {}, '适合跨楼层、相隔较远或隔了 2~3 堵厚重承重墙。波长长绕射强，信号衰减慢，保底不掉线；但受限于 20MHz 频宽，实际带宽约 30~50Mbps。')
                    ]),
                    E('div', { 'style': 'border-top: 1px dashed var(--cw-border); padding-top: 6px; color: var(--cw-text-muted); font-size: 11px;' }, '💡 提示：无论选择哪个骨干频段，主子路由的终端 AP 均保持 2.4G + 5G 双频并发全开，手机依然能在全屋自由连接并享受 15ms 无缝漫游！')
                ]),
                
                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #059669; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const curEnabled = card.querySelector('#mesh-card-enabled').value;
                            const curRole = card.querySelector('#mesh-card-role').value;
                            const curBand = card.querySelector('#mesh-card-band').value;
                            const curId = card.querySelector('#mesh-card-id').value.trim() || (curBand === '2.4G' ? 'chawrt_mesh_2g' : 'chawrt_mesh_5g');
                            const curCh = card.querySelector('#mesh-card-channel').value;
                            
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在写入 802.11s 骨干网配置...';
                            
                            callSetMeshConfig(curEnabled, curRole, curId, 'chawrt@80211s', curCh, curBand).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 骨干网配置已生效';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    appendMessage('assistant', `🎉 **802.11s 无线 Mesh 骨干网已成功激活！**\n\n• **当前节点角色**：\`${curRole === 'master' ? '主路由网关 (Master)' : '子路由分身 (Satellite)'}\`\n• **回传频段**：\`${curBand === '2.4G' ? '2.4GHz 强力穿墙模式' : '5GHz 极速回传模式'}\`\n• **Mesh ID**：\`${curId}\`\n• **回传信道**：\`信道 ${curCh}\`\n• **加密标准**：\`WPA3-SAE 硬件加速\`\n\n骨干链路已无损桥入 \`br-lan\`。无论选择哪种回传，终端 AP 均已同步开启双频并发。现在可以使用网线接入新子路由，由小茶助手自动完成一键配对纳管！`);
                                } else {
                                    btn.innerText = '❌ 配置失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 写入 Mesh 骨干配置失败: ${err.message}`);
                            });
                        }
                    }, '✅ 确认应用 Mesh 骨干网'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消本次 Mesh 骨干网配置。');
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendMeshPairNodeCard(param) {
            const targetIp = param.target_ip || '';
            const nodeName = param.node_name || '卧室分身路由';
            const targetLanIp = param.target_lan_ip || (window.location && window.location.hostname && window.location.hostname.match(/^[0-9]+\.[0-9]+\.[0-9]+/) ? window.location.hostname.replace(/\.[0-9]+$/, '.2') : '192.168.8.2');
            
            const card = E('div', {
                'class': 'mesh-pair-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #8b5cf6; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #7c3aed; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🔗'),
                        E('span', {}, '一键自动配对子路由 (802.11kvrs 纯二层 Mesh)')
                    ]),
                    E('span', { 'style': 'background: #ede9fe; color: #6d28d9; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, '端云免密互信')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px;' }, param.explanation || '检测到新 ChaWrt 路由器接入！小茶助手将自动向其注入 Master 的 Ed25519 免密密钥，将其自动配置为纯二层 AP，并无感下发 802.11s 骨干与 802.11k/v/r 漫游参数。'),
                
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '子路由当前临时 IP:'),
                        E('input', {
                            'id': 'pair-card-target-ip',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'value': targetIp,
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        })
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '子路由命名:'),
                        E('input', {
                            'id': 'pair-card-node-name',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'value': nodeName,
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        })
                    ]),
                    E('div', { 'style': 'grid-column: span 2;' }, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '配对后固定的同网段静态 LAN IP:'),
                        E('input', {
                            'id': 'pair-card-lan-ip',
                            'type': 'text',
                            'class': 'cbi-input-text',
                            'value': targetLanIp,
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        })
                    ]),
                    E('div', { 'style': 'grid-column: span 2;' }, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '子路由 root 密码 (首次免密握手):'),
                        E('input', {
                            'id': 'pair-card-pwd',
                            'type': 'password',
                            'class': 'cbi-input-text',
                            'placeholder': '出厂默认无密码请留空，或输入 root 登录密码',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;'
                        })
                    ])
                ]),
                
                E('div', { 'style': 'background: var(--cw-bg-secondary); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 12px; color: var(--cw-text-sub); line-height: 1.5;' }, [
                    E('div', { 'style': 'font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '🚀 自动化流水线保障：'),
                    E('div', {}, '1. 自动关闭子路由 DHCP，消除双 DHCP 抢客与 IP 冲突；'),
                    E('div', {}, '2. 自动同步主路由同名 Wi-Fi、密码与 802.11r 移动域；'),
                    E('div', {}, '3. 配对成功后即可拔下网线，拿到目标房间通电，5GHz 骨干网将秒级自动建立。')
                ]),
                
                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #7c3aed; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const curTargetIp = card.querySelector('#pair-card-target-ip').value.trim();
                            const curName = card.querySelector('#pair-card-node-name').value.trim() || '分身路由';
                            const curLanIp = card.querySelector('#pair-card-lan-ip').value.trim() || '192.168.1.2';
                            const curPwd = card.querySelector('#pair-card-pwd').value;
                            
                            if (!curTargetIp) {
                                alert('请输入目标子路由当前的临时 IP 地址！');
                                return;
                            }
                            
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在进行 SSH 免密注入与二层 Mesh 配置...';
                            
                            callPairMeshNode(curTargetIp, curName, curLanIp, curPwd).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 配对下发完成';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    appendMessage('assistant', `🎉 **子路由【${curName}】已成功完成配对并固化！**\n\n• **新固定局域网 IP**：\`${curLanIp}\`（与主路由处于同一二层大局域网）\n• **子路由 DHCP**：已自动彻底停用，消除网络冲突\n• **802.11s 骨干网**：已注入 Master 相同 Mesh ID 与 WPA3 加密\n• **802.11k/v/r 漫游**：已同步同名 SSID、密码与移动域\n• **免密管理集群**：Master Ed25519 公钥已永久注入子路由\n\n👉 **下一步操作**：现在您可以拔下两台路由器之间的网线，将这台【${curName}】放置到卧室或书房插上电源，无线自愈骨干网将在通电后秒级自动连通！`);
                                } else {
                                    btn.innerText = '❌ 配对失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 子路由配对下发失败: ${err.message}`);
                            });
                        }
                    }, '⚡ 确认一键完成 Mesh 配对'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消本次子路由配对。');
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendMeshUnpairNodeCard(param) {
            const rawId = String(param.id || '').trim();
            const isValidId = (/^([0-9]{1,3}\.){3}[0-9]{1,3}$/.test(rawId) || /^node_[A-Za-z0-9_]+$/.test(rawId));
            const nodeId = isValidId ? rawId : '';
            const nodeName = param.node_name || 'Mesh 子节点';
            const explanation = !isValidId
                ? `❌ 提议解绑的节点标识或 IP 格式无效（"${rawId}"），必须为合法的 IPv4 地址或形如 node_<name> 的标识符。`
                : (param.explanation || `即将解绑并移除 Mesh 子节点【${nodeName}】(${nodeId})。解绑后，该节点将从当前主路由的 Mesh 拓扑与受信任列表中移除。`);

            const card = E('div', {
                'class': 'mesh-unpair-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #ef4444; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #ef4444; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '✂️'),
                        E('span', {}, 'Mesh 子节点解绑确认')
                    ]),
                    E('span', { 'style': 'background: rgba(239,68,68,0.15); color: #ef4444; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, '节点解绑')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' }, explanation),
                
                E('div', { 'style': 'background: var(--cw-bg-secondary); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'display: flex; justify-content: space-between; margin-bottom: 6px;' }, [
                        E('span', { 'style': 'color: var(--cw-text-sub);' }, '目标节点名称:'),
                        E('span', { 'style': 'font-weight: 600;' }, nodeName)
                    ]),
                    E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                        E('span', { 'style': 'color: var(--cw-text-sub);' }, '节点标识 / IP:'),
                        E('code', { 'style': 'background: var(--cw-input-bg); padding: 2px 6px; border-radius: 4px; font-size: 12px;' }, nodeId || rawId || '未指定')
                    ])
                ]),
                
                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': isValidId
                            ? 'background: #dc2626; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;'
                            : 'background: #9ca3af; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: not-allowed; font-size: 13px; font-weight: 600;',
                        'disabled': !isValidId,
                        'click': function(ev) {
                            if (!nodeId || !isValidId) {
                                alert('节点标识或 IP 格式无效，无法执行解绑！');
                                return;
                            }
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在解绑节点...';
                            
                            callUnpairMeshNode(nodeId).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 解绑成功';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    appendMessage('assistant', `🎉 **Mesh 子节点【${nodeName}】(${nodeId}) 已成功解绑！**\n\n已从主路由受信任节点与拓扑配置中移除。如需重新配对，请将子路由接入有线网络后重新扫描配对。`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '❌ 解绑失败: ' + (res && res.message ? res.message : '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '❌ 解绑失败';
                                appendMessage('assistant', `❌ 解绑 Mesh 子节点失败: ${err.message}`);
                            });
                        }
                    }, '🗑️ 确认解绑该节点'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消解绑 Mesh 子节点【${nodeName}】。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendQosCard(param) {
            const targetIp = param.target || '';
            const isAll = (targetIp === 'all');
            const hostName = isAll ? '全网所有在线设备 (全局)' : (param.hostname || '终端设备');
            const defaultDl = (param.dl_mbps !== undefined && param.dl_mbps !== null) ? parseInt(param.dl_mbps) : 10;
            const defaultUl = (param.ul_mbps !== undefined && param.ul_mbps !== null) ? parseInt(param.ul_mbps) : 2;
            const hasTime = (param.weekdays || param.timestart || param.timestop);
            
            const card = E('div', {
                'class': 'qos-config-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: #0369a1; display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '⚡'),
                        E('span', {}, 'eBPF 智能流控与限速授权')
                    ]),
                    E('span', { 'style': 'background: #e0f2fe; color: #0284c7; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;' }, '内核硬件加速 TC-eBPF')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px;' }, [
                    E('span', {}, param.explanation || '用户请求对指定设备设置智能流控限速规则。'),
                    E('div', { 'style': 'margin-top: 6px; font-weight: 600; color: var(--cw-text-main);' }, [
                        E('span', {}, `目标终端：${hostName} `),
                        E('code', { 'style': 'background: var(--cw-bg-secondary); padding: 2px 6px; border-radius: 4px; color: var(--cw-text-main); border: 1px solid var(--cw-border);' }, targetIp)
                    ]),
                    hasTime ? E('div', { 'style': 'margin-top: 6px; font-size: 12px; color: #0284c7; font-weight: 600;' }, [
                        E('span', {}, '⏰ 定时规则：'),
                        E('span', { 'style': 'background: #e0f2fe; padding: 2px 8px; border-radius: 4px;' }, `${param.weekdays || '每天'} ${param.timestart || '00:00'} ~ ${param.timestop || '23:59'}`)
                    ]) : ''
                ]),
                
                // Form Fields
                E('div', { 'class': 'cw-grid-2', 'style': 'display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px;' }, [
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '下行限速 (下载带宽 Mbps，0为不限速):'),
                        E('input', {
                            'id': 'qos-card-dl',
                            'type': 'number',
                            'min': '0',
                            'class': 'cbi-input-text',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                            'value': defaultDl
                        })
                    ]),
                    E('div', {}, [
                        E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '上行限速 (上传带宽 Mbps，0为不限速):'),
                        E('input', {
                            'id': 'qos-card-ul',
                            'type': 'number',
                            'min': '0',
                            'class': 'cbi-input-text',
                            'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                            'value': defaultUl
                        })
                    ])
                ]),

                // Quick Presets
                E('div', { 'style': 'display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 12px;' }, [
                    E('span', { 'style': 'font-size: 12px; color: var(--cw-text-muted); line-height: 24px;' }, '快捷预设：'),
                    E('button', {
                        'type': 'button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;',
                        'click': function() {
                            card.querySelector('#qos-card-dl').value = 0;
                            card.querySelector('#qos-card-ul').value = 0;
                        }
                    }, '🚀 解除限速 (0/0)'),
                    E('button', {
                        'type': 'button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;',
                        'click': function() {
                            card.querySelector('#qos-card-dl').value = 50;
                            card.querySelector('#qos-card-ul').value = 20;
                        }
                    }, '🎮 游戏电竞 (50M/20M)'),
                    E('button', {
                        'type': 'button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;',
                        'click': function() {
                            card.querySelector('#qos-card-dl').value = 20;
                            card.querySelector('#qos-card-ul').value = 5;
                        }
                    }, '📺 追剧视频 (20M/5M)'),
                    E('button', {
                        'type': 'button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); border-radius: 4px; padding: 2px 8px; font-size: 11px; cursor: pointer;',
                        'click': function() {
                            card.querySelector('#qos-card-dl').value = 5;
                            card.querySelector('#qos-card-ul').value = 1;
                        }
                    }, '🐢 严格限制 (5M/1M)')
                ]),
                
                // Technical Note
                E('div', {
                    'style': 'background: var(--cw-bg-subtle); border-left: 4px solid #0284c7; padding: 8px 12px; font-size: 12px; color: #38bdf8; border-radius: 0 6px 6px 0; margin-bottom: 14px;'
                }, '⚡ chaWrt 智能流控采用 Linux 内核 TC eBPF 引擎，由 BPF Map 直接控制网络包调度，纳秒级生效且与 MediaTek PPE 硬件加速 Selective 联动。'),
                
                // Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const dlVal = parseInt(card.querySelector('#qos-card-dl').value) || 0;
                            const ulVal = parseInt(card.querySelector('#qos-card-ul').value) || 0;
                            
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在下发 eBPF 规则...';
                            
                            callSetQosLimit(targetIp, dlVal, ulVal, param.weekdays, param.timestart, param.timestop).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ eBPF 限速已在内核生效';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    const actionText = (dlVal === 0 && ulVal === 0) 
                                        ? `🎉 **已成功解除设备 ${targetIp} 的流控限制！**\n\n该设备现已恢复全速网络吞吐。`
                                        : `🎉 **设备 ${targetIp} eBPF 智能流控已立即生效！**\n\n• **目标设备**：\`${targetIp}\` (${hostName})\n• **下行限速**：\`${dlVal} Mbps\`\n• **上行限速**：\`${ulVal} Mbps\`${param.weekdays ? `\n• **生效星期**：\`${param.weekdays}\`` : ''}${param.timestart ? `\n• **生效时段**：\`${param.timestart} ~ ${param.timestop}\`` : ''}\n\n内核 TC eBPF 模块已纳秒级更新流量调度策略。`;
                                    appendMessage('assistant', actionText);
                                } else {
                                    btn.innerText = '❌ 下发失败: ' + (res.message || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ eBPF 流控下发失败: ${err.message}`);
                            });
                        }
                    }, '✅ 确认并立即下发内核限速'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', `已取消对设备 [${targetIp}] 的流控限速提案。保持现有速率运行。`);
                        }
                    }, '❌ 取消')
                ])
            ]);
            
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendNetworkTuneCard(param) {
            const card = E('div', {
                'class': 'network-tune-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #2563eb; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); margin-bottom: 8px;' }, '网络优化'),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 10px; line-height: 1.5;' }, (param && param.explanation) || '按当前网络和无线配置列出可以改进的项。确认后才会写入。'),
                E('div', { 'class': 'tune-list', 'style': 'font-size: 13px; color: var(--cw-text-main);' }, '正在读取当前配置…')
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;

            callGetNetworkTune().then(res => {
                const list = card.querySelector('.tune-list');
                const actions = (res && res.actions) || [];
                list.innerHTML = '';
                if (!actions.length) {
                    list.textContent = '当前网络和无线配置已经在建议值上，没有需要改的项。';
                    return;
                }
                actions.forEach(item => {
                    list.appendChild(E('div', {
                        'style': 'padding: 8px 0; border-top: 1px solid var(--cw-border);'
                    }, [
                        E('div', { 'style': 'font-weight: 600;' }, item.title || item.id),
                        E('div', { 'style': 'color: var(--cw-text-muted); margin-top: 2px;' }, (item.current || '') + ' → ' + (item.target || '')),
                        E('div', { 'style': 'margin-top: 2px;' }, item.reason || '')
                    ]));
                });
                const ids = actions.map(item => item.id).join(',');
                list.appendChild(E('div', { 'style': 'display: flex; gap: 10px; margin-top: 12px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.textContent = '正在应用…';
                            callApplyNetworkTune(ids).then(applyRes => {
                                btn.textContent = (applyRes && applyRes.success) ? '已应用' : '未应用';
                                appendMessage('assistant', (applyRes && applyRes.message) || '网络优化已结束。');
                            }).catch(err => {
                                btn.disabled = false;
                                btn.textContent = '重试';
                                appendMessage('assistant', '网络优化失败：' + err.message);
                            });
                        }
                    }, '确认并应用'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消网络优化，配置保持原样。');
                        }
                    }, '取消')
                ]));
            }).catch(err => {
                card.querySelector('.tune-list').textContent = '读取配置失败：' + err.message;
            });
        }

        // Append 2.4G/5G Wi-Fi Performance & Signal Optimization Interactive Proposal Card
        function appendWifiOptimizeCard(param) {
            const card = E('div', {
                'class': 'wifi-optimize-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '📡'),
                        E('span', {}, '2.4G / 5G 无线性能与信号调优提案')
                    ]),
                    E('span', { 'style': 'background: #e0f2fe; color: #0284c7; padding: 2px 8px; border-radius: 10px; font-size: 11px; font-weight: 700;' }, '射频与规约深度调优')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' }, (param && param.summary) || '已完成 2.4G 与 5G 无线链路全面体检。请勾选您希望执行的调优项：'),
                E('div', { 'class': 'wifi-tune-list', 'style': 'font-size: 13px; color: var(--cw-text-main);' }, '正在读取底层无线射频状态与信道扫描数据…')
            ]);
            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;

            callDiagnoseWifiPerformance().then(res => {
                const list = card.querySelector('.wifi-tune-list');
                const actions = (res && res.actions) || [];
                const radios = (res && res.radios) || [];
                list.innerHTML = '';

                if (radios.length > 0) {
                    const snapDiv = E('div', {
                        'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 12px; margin-bottom: 12px; font-size: 12px;'
                    }, [
                        E('div', { 'style': 'font-weight: 600; margin-bottom: 4px; color: var(--cw-text-muted);' }, '📊 当前射频实测快照：'),
                        E('div', { 'style': 'display: flex; gap: 16px; flex-wrap: wrap;' }, radios.map(r => {
                            const is5g = r.band === '5g';
                            return E('div', {}, [
                                E('span', { 'style': `font-weight: 700; color: ${is5g ? '#0284c7' : '#d97706'};` }, `${is5g ? '5G' : '2.4G'} (${r.radio}): `),
                                E('span', {}, `信道 ${r.channel} · 频宽 ${r.htmode} · 功率 ${r.txpower}dBm · 国家码 ${r.config_country || '未配(00)'}`),
                                r.country_trap ? E('span', { 'style': 'color: #dc2626; font-weight: 700; margin-left: 4px;' }, '⚠️功率受限') : null,
                                r.is_dfs ? E('span', { 'style': 'color: #f59e0b; font-weight: 700; margin-left: 4px;' }, '⚠️DFS雷达区') : null
                            ]);
                        }))
                    ]);
                    list.appendChild(snapDiv);
                }

                if (!actions.length) {
                    list.appendChild(E('div', { 'style': 'padding: 8px 0; color: #16a34a; font-weight: 600;' }, '🎉 当前 2.4G 与 5G 无线配置已达到满血状态，未发现功率锁死或信道冲突问题！'));
                    return;
                }

                actions.forEach(item => {
                    const chkId = `wifi_act_${item.id}`;
                    let badgeColor = '#0284c7';
                    let badgeText = '常规优化';
                    if (item.category === 'regulatory' || item.category === 'power') {
                        badgeColor = '#dc2626';
                        badgeText = '🔥 释放满血功率';
                    } else if (item.category === 'channel') {
                        badgeColor = '#ea580c';
                        badgeText = '🛡️ 避开雷达罚站';
                    } else if (item.category === 'htmode') {
                        badgeColor = '#16a34a';
                        badgeText = '🚀 跑满千兆频宽';
                    }

                    const itemDiv = E('div', {
                        'style': 'padding: 10px 0; border-top: 1px solid var(--cw-border); display: flex; align-items: flex-start; gap: 10px;'
                    }, [
                        E('input', {
                            'type': 'checkbox',
                            'id': chkId,
                            'value': item.id,
                            'checked': true,
                            'style': 'margin-top: 3px; cursor: pointer; width: 16px; height: 16px;'
                        }),
                        E('label', { 'for': chkId, 'style': 'flex: 1; cursor: pointer;' }, [
                            E('div', { 'style': 'display: flex; align-items: center; gap: 8px; font-weight: 600;' }, [
                                E('span', {}, item.title),
                                E('span', { 'style': `background: ${badgeColor}18; color: ${badgeColor}; padding: 1px 6px; border-radius: 4px; font-size: 11px; font-weight: 700;` }, badgeText)
                            ]),
                            E('div', { 'style': 'color: var(--cw-text-muted); margin-top: 3px; font-size: 12px;' }, [
                                E('span', { 'style': 'text-decoration: line-through; margin-right: 6px;' }, item.current),
                                E('span', { 'style': 'color: #16a34a; font-weight: 700;' }, `➔ ${item.target}`)
                            ]),
                            E('div', { 'style': 'margin-top: 3px; font-size: 12px; color: var(--cw-text-sub); line-height: 1.4;' }, item.reason)
                        ])
                    ]);
                    list.appendChild(itemDiv);
                });

                list.appendChild(E('div', { 'style': 'display: flex; gap: 10px; margin-top: 14px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const checked = Array.from(card.querySelectorAll('input[type="checkbox"]:checked')).map(cb => cb.value);
                            if (!checked.length) {
                                alert('请至少勾选一个调优项！');
                                return;
                            }
                            btn.disabled = true;
                            btn.textContent = '正在应用调优并重载射频…';
                            callApplyWifiTune(checked.join(',')).then(applyRes => {
                                btn.textContent = (applyRes && applyRes.success) ? '✅ 调优已生效' : '❌ 应用失败';
                                appendMessage('assistant', (applyRes && applyRes.message) || 'Wi-Fi 调优已完成！');
                            }).catch(err => {
                                btn.disabled = false;
                                btn.textContent = '重试';
                                appendMessage('assistant', 'Wi-Fi 调优执行异常：' + err.message);
                            });
                        }
                    }, '🚀 确认并应用所选项 (一键满血优化)'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消无线调优，当前 Wi-Fi 配置保持原样。');
                        }
                    }, '取消')
                ]));
            }).catch(err => {
                card.querySelector('.wifi-tune-list').textContent = '读取无线配置失败：' + err.message;
            });
        }

        // Append Hardware Acceleration Interactive Proposal Card
        function appendHwOffloadCard(param) {
            const isEnable = (param.enabled === '1' || param.enabled === true || param.mode === 'hw');
            const targetMode = param.mode || (isEnable ? 'hw' : 'off');
            const cardColor = isEnable ? '#16a34a' : '#d97706';
            const icon = isEnable ? '🚀' : '🛑';
            const title = isEnable ? '开启硬件加速 (MediaTek PPE 硬件 NAT 流分流)' : '关闭硬件加速 (标准协议栈转发)';

            const card = E('div', {
                'class': 'hwoffload-config-card',
                'style': `background: var(--cw-bg-card); border: 2px solid ${cardColor}; border-radius: 12px; padding: 16px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);`
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': `font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;` }, [
                        E('span', { 'style': 'font-size: 18px;' }, icon),
                        E('span', {}, title)
                    ]),
                    E('span', { 'style': `background: var(--cw-bg-secondary); color: ${cardColor}; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid var(--cw-border);` }, isEnable ? '性能提升 · CPU 零负载' : '协议栈直通 · 便于排障')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 12px; line-height: 1.5;' }, param.explanation || '用户请求调整路由器的硬件加速运行模式。'),

                // Parameter Overview Table
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 13px; color: var(--cw-text-main);' }, [
                    E('div', { 'style': 'margin-bottom: 6px; display: flex; justify-content: space-between;' }, [
                        E('span', { 'style': 'color: var(--cw-text-muted);' }, '目标动作：'),
                        isEnable
                            ? E('strong', { 'style': 'color: #16a34a;' }, '🟢 开启芯片级硬件加速 (MediaTek PPE)')
                            : E('strong', { 'style': 'color: #d97706;' }, '🛑 关闭硬件加速 (转为 Linux 标准协议栈)')
                    ]),
                    E('div', { 'style': 'margin-bottom: 6px; display: flex; justify-content: space-between;' }, [
                        E('span', { 'style': 'color: var(--cw-text-muted);' }, '底层机制：'),
                        E('span', {}, 'nftables flowtable offload 硬件流表分流')
                    ]),
                    E('div', { 'style': 'display: flex; justify-content: space-between;' }, [
                        E('span', { 'style': 'color: var(--cw-text-muted);' }, 'eBPF 协同机制：'),
                        E('span', { 'style': 'color: #0284c7; font-weight: 600;' }, 'chaWrt 独家 Selective PPE (限速主机走 eBPF，普通流量走硬件直通)')
                    ])
                ]),

                // Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px;' }, [
                    E('button', {
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': `background: ${cardColor}; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;`,
                        'click': function(ev) {
                            const btn = ev.target;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在重载防火墙与流表规则...';

                            callSetHwOffload(isEnable ? '1' : '0', targetMode).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 设置已生效';
                                    btn.style.background = '#16a34a';
                                    appendMessage('assistant', `🎉 **硬件加速已成功${isEnable ? '开启' : '关闭'}！**\n\n${res.message || '防火墙及硬件流表规则已重载生效。'}`);
                                    refreshMetrics(false);
                                } else {
                                    btn.innerText = '❌ 执行失败: ' + ((res && res.message) || '未知错误');
                                    btn.style.background = '#dc2626';
                                }
                            }).catch(err => {
                                btn.innerText = '❌ 写入失败';
                                appendMessage('assistant', `❌ 硬件加速配置失败: ${err.message}`);
                            });
                        }
                    }, isEnable ? '🚀 确认开启硬件加速' : '🛑 确认关闭硬件加速'),
                    E('button', {
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消硬件加速调整提案，保持当前配置运行。');
                        }
                    }, '❌ 取消')
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append VPS Penetration Deployment Card (SSH Passwordless Automation)
        function appendVpsPenetrationCard(param) {
            const vpsIp = param.vps_ip || '';
            const vpsUser = param.vps_user || 'root';
            const vpsPort = param.vps_port || '22';
            const webPort = param.remote_web_port || '18000';

            const card = E('div', {
                'class': 'vps-penetration-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #7c3aed; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🌐'),
                        E('span', {}, 'VPS 内网穿透一键部署 (SSH 免密自动化)')
                    ]),
                    E('span', { 'style': 'background: var(--cw-bg-secondary); color: #7c3aed; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid var(--cw-border);' }, '🔐 纯公钥免密 · 零密码泄露')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 14px; line-height: 1.5;' }, param.explanation || '用户请求通过 SSH 免密方式在云服务器 (VPS) 上全自动部署 frps 服务端并与路由器客户端 xfrpc 连通。'),

                // Step 1: VPS Authorization Command
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between;' }, [
                        E('span', {}, '第 1 步：在 VPS 终端执行免密授权命令'),
                        E('span', { 'id': 'vps-key-loading', 'style': 'font-size: 11px; color: var(--cw-text-muted); font-weight: normal;' }, '正在获取路由器公钥...')
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); margin-bottom: 6px;' }, '说明：请先通过 SSH 登录您的 VPS 终端（无论当前是 root 还是 ubuntu / debian 用户），粘贴并执行下方的一行授权命令即可：'),
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('textarea', {
                            'id': 'vps-auth-cmd',
                            'readonly': 'readonly',
                            'style': 'flex: 1; height: 52px; font-family: monospace; font-size: 11px; background: var(--cw-input-bg); color: var(--cw-input-text); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; resize: none; outline: none;'
                        }, '正在生成路由器专属 Ed25519 密钥...'),
                        E('button', {
                            'type': 'button',
                            'id': 'btn-copy-auth-cmd',
                            'class': 'btn cbi-button',
                            'style': 'background: #7c3aed; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-size: 12px; cursor: pointer; white-space: nowrap; font-weight: 600;',
                            'click': function(ev) {
                                const ta = card.querySelector('#vps-auth-cmd');
                                if (ta && ta.value) {
                                    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                                        navigator.clipboard.writeText(ta.value);
                                    } else {
                                        ta.select();
                                        document.execCommand('copy');
                                    }
                                    ev.target.innerText = '✅ 已复制授权命令！';
                                    setTimeout(() => { ev.target.innerText = '📋 复制命令'; }, 3000);
                                }
                            }
                        }, '📋 复制命令')
                    ]),
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-top: 6px; line-height: 1.4;' }, '💡 提示：该命令将公钥添加至您在 VPS 当前登录用户的 ~/.ssh/authorized_keys。若您当前登录的是 ubuntu、debian 等非 root 用户，请在第 2 步中将【SSH 用户名】填写为您登录的用户名（支持免密 sudo 自动部署）。')
                ]),

                // Step 2: VPS Connection & Proxy Parameters
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;' }, [
                        E('div', { 'style': 'display: flex; align-items: center; gap: 8px;' }, [
                            E('span', {}, '第 2 步：填写 VPS 连接与穿透参数'),
                            E('a', {
                                'href': 'https://bwh81.net/aff.php?aff=24134',
                                'target': '_blank',
                                'rel': 'noopener noreferrer',
                                'style': 'font-size: 11.5px; font-weight: 600; color: #f59e0b; text-decoration: none;'
                            }, '🛒 推荐选购搬瓦工 VPS →')
                        ]),
                        E('div', { 'style': 'font-size: 12px; display: flex; align-items: center; gap: 6px;' }, [
                            E('span', { 'style': 'color: var(--cw-text-muted); font-weight: normal;' }, '已纳管服务器快捷载入:'),
                            E('select', {
                                'id': 'vps-pen-server-select',
                                'style': 'padding: 3px 8px; font-size: 11.5px; border-radius: 4px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            }, [
                                E('option', { 'value': '' }, '-- 选择已有服务器 --')
                            ])
                        ])
                    ]),
                    E('div', { 'class': 'cw-grid-4', 'style': 'display: grid; grid-template-columns: 1.8fr 1.2fr 1fr 1fr; gap: 10px;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'VPS 公网 IP 地址:'),
                            E('input', {
                                'id': 'vps-input-ip',
                                'type': 'text',
                                'class': 'cbi-input-text',
                                'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                                'placeholder': '例如: 47.98.123.45',
                                'value': vpsIp
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'SSH 用户名:'),
                            E('input', {
                                'id': 'vps-input-user',
                                'type': 'text',
                                'class': 'cbi-input-text',
                                'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                                'placeholder': '如 root 或 ubuntu',
                                'value': vpsUser
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, 'SSH 端口:'),
                            E('input', {
                                'id': 'vps-input-port',
                                'type': 'number',
                                'class': 'cbi-input-text',
                                'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                                'value': vpsPort
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 12px; font-weight: 600; color: var(--cw-text-main); margin-bottom: 4px;' }, '外网 Web 端口:'),
                            E('input', {
                                'id': 'vps-input-web-port',
                                'type': 'number',
                                'class': 'cbi-input-text',
                                'style': 'width: 100%; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); border-radius: 6px; padding: 6px 10px; font-size: 13px;',
                                'value': webPort
                            })
                        ])
                    ]),
                    E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted); margin-top: 8px; line-height: 1.4;' }, '⚡ 国内 VPS 下载加速：系统已自动内置 ghproxy.cn、gh-proxy.com 等国内高速镜像节点（秒级下载，自动容灾回退）。若您的 VPS 处于严格隔离的纯内网环境，亦可在 VPS 手动将 frps 放置在 /usr/local/bin/frps，部署时将自动检测并跳过下载。')
                ]),

                // Status Div for feedback
                E('div', {
                    'id': 'vps-status-div',
                    'style': 'display: none; padding: 10px 14px; border-radius: 8px; font-size: 13px; margin-bottom: 14px; line-height: 1.5;'
                }),

                // Step 3: Action Buttons
                E('div', { 'style': 'display: flex; gap: 10px; flex-wrap: wrap;' }, [
                    E('button', {
                        'id': 'btn-vps-test',
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const ip = (card.querySelector('#vps-input-ip').value || '').trim();
                            const user = (card.querySelector('#vps-input-user').value || 'root').trim();
                            const port = (card.querySelector('#vps-input-port').value || '22').trim();
                            const statusDiv = card.querySelector('#vps-status-div');

                            if (!ip) {
                                alert('请先输入 VPS 公网 IP 地址！');
                                return;
                            }

                            btn.disabled = true;
                            btn.innerText = '⏳ 正在测试免密连接...';
                            statusDiv.style.display = 'block';
                            statusDiv.style.background = 'var(--cw-bg-subtle)';
                            statusDiv.style.border = '1px solid var(--cw-border)';
                            statusDiv.style.color = 'var(--cw-text-main)';
                            statusDiv.innerText = `正在向 ${user}@${ip}:${port} 发起 SSH 握手探测...`;

                            callTestVpsSsh(ip, port, user).then(res => {
                                btn.disabled = false;
                                btn.innerText = '🔍 测试免密连接';
                                if (res && res.connected) {
                                    if (res.sudo_ok === false) {
                                        statusDiv.style.background = '#fefce8';
                                        statusDiv.style.border = '1px solid #fef08a';
                                        statusDiv.style.color = '#854d0e';
                                        statusDiv.innerHTML = `⚠️ <strong>免密连接成功（用户: ${escapeHtml(user)}），但检测到该用户执行 sudo 需要密码！</strong><br><span style="font-size: 12px;">自动部署服务端需要管理员提权。请在 VPS 终端执行免密提权配置：<code>echo '$USER ALL=(ALL) NOPASSWD:ALL' | sudo tee /etc/sudoers.d/$USER</code>，或者改用 root 用户。</span>`;
                                    } else {
                                        statusDiv.style.background = '#f0fdf4';
                                        statusDiv.style.border = '1px solid #bbf7d0';
                                        statusDiv.style.color = '#15803d';
                                        statusDiv.innerHTML = `🎉 <strong>免密连接与管理员权限检查通过！</strong><br><span style="font-size: 12px;">已成功通过 Ed25519 公钥握手 VPS (${escapeHtml(user)}@${escapeHtml(ip)}:${escapeHtml(port)})，可以开始一键自动部署服务端。</span>`;
                                    }
                                } else {
                                    statusDiv.style.background = '#fef2f2';
                                    statusDiv.style.border = '1px solid #fecaca';
                                    statusDiv.style.color = '#991b1b';
                                    statusDiv.innerHTML = `❌ <strong>连接失败：</strong>${sanitizeHtml((res && res.message) || '未知错误')}<br><span style="font-size: 12px; color: #b91c1c;">提示：请确保在 VPS 终端执行授权命令时的用户与填写的【SSH 用户名】一致，且安全组已放行 SSH 端口。</span>`;
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '🔍 测试免密连接';
                                statusDiv.style.background = '#fef2f2';
                                statusDiv.style.border = '1px solid #fecaca';
                                statusDiv.style.color = '#991b1b';
                                statusDiv.innerHTML = `❌ <strong>测试异常：</strong>${sanitizeHtml(err.message)}`;
                            });
                        }
                    }, '🔍 测试免密连接'),

                    E('button', {
                        'id': 'btn-vps-deploy',
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #7c3aed; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const ip = (card.querySelector('#vps-input-ip').value || '').trim();
                            const user = (card.querySelector('#vps-input-user').value || 'root').trim();
                            const port = (card.querySelector('#vps-input-port').value || '22').trim();
                            const webP = (card.querySelector('#vps-input-web-port').value || '18000').trim();
                            const statusDiv = card.querySelector('#vps-status-div');

                            if (!ip) {
                                alert('请先输入 VPS 公网 IP 地址！');
                                return;
                            }

                            btn.disabled = true;
                            btn.innerText = '⏳ 正在远程部署 frps 并配置路由器 (约 15~30 秒)...';
                            statusDiv.style.display = 'block';
                            statusDiv.style.background = '#eff6ff';
                            statusDiv.style.border = '1px solid #bfdbfe';
                            statusDiv.style.color = '#1e40af';
                            statusDiv.innerHTML = `⏳ 正在连接 VPS (${escapeHtml(user)}@${escapeHtml(ip)}) 下载安装 frps、生成配置、创建 systemd 服务并启动路由器 xfrpc...`;

                            if (typeof L !== 'undefined' && L.env) L.env.rpctimeout = 180;
                            callDeployVpsFrps(ip, port, user, '7001', '', webP)
                                .then(pollVpsDeployJob)
                                .then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 部署完成并已连通！';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    statusDiv.style.background = '#f0fdf4';
                                    statusDiv.style.border = '1px solid #bbf7d0';
                                    statusDiv.style.color = '#15803d';
                                    const safeWebUrl = isSafeHttpUrl(res.web_url) ? String(res.web_url).trim() : '';
                                    if (safeWebUrl) {
                                        dom.content(statusDiv, [
                                            document.createTextNode('🎉 '),
                                            E('strong', {}, '双端部署成功！'),
                                            E('br'),
                                            document.createTextNode('公网访问链接：'),
                                            E('a', {
                                                'href': safeWebUrl,
                                                'target': '_blank',
                                                'rel': 'noopener noreferrer',
                                                'style': 'color: #15803d; font-weight: 700; text-decoration: underline;'
                                            }, safeWebUrl)
                                        ]);
                                        appendMessage('assistant', `🎉 **VPS 内网穿透已成功自动部署并连通！**\n\n• **云端服务器**：\`${res.vps_user || user}@${res.vps_ip}:${res.server_port}\` (frps 已注册为 systemd 系统自启服务，TLS 加密已默认启用)\n• **公网 Web 访问**：[${safeWebUrl}](${safeWebUrl})\n• **路由器客户端**：\`xfrpc\` 已自动同步配置并完成握手连接。`);
                                    } else {
                                        dom.content(statusDiv, [
                                            document.createTextNode('🎉 '),
                                            E('strong', {}, '双端部署成功（已默认开启 TLS 加密）！'),
                                            E('br'),
                                            document.createTextNode(res.message || '出于安全策略默认未公网暴露 80 管理后台，可按需手动添加穿透映射。')
                                        ]);
                                        appendMessage('assistant', `🎉 **VPS 内网穿透已成功自动部署并连通！**\n\n• **云端服务器**：\`${res.vps_user || user}@${res.vps_ip}:${res.server_port}\` (frps 已注册为 systemd 系统自启服务)\n• **安全传输**：\`xfrpc\` 已默认启用 **TLS 加密** 并完成连接，默认未将路由器 80 管理后台直接暴露在公网。\n\n如需外网访问特定内网业务端口，可直接对我说“添加一个穿透规则”。`);
                                    }
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '🚀 一键自动部署服务端并拉通穿透';
                                    statusDiv.style.background = '#fef2f2';
                                    statusDiv.style.border = '1px solid #fecaca';
                                    statusDiv.style.color = '#991b1b';
                                    statusDiv.innerHTML = `❌ <strong>部署失败：</strong>${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '🚀 一键自动部署服务端并拉通穿透';
                                statusDiv.style.background = '#fef2f2';
                                statusDiv.style.border = '1px solid #fecaca';
                                statusDiv.style.color = '#991b1b';
                                statusDiv.innerHTML = `❌ <strong>部署过程发生异常：</strong>${sanitizeHtml(err.message)}`;
                            });
                        }
                    }, '🚀 一键自动部署服务端并拉通穿透'),

                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消 VPS 内网穿透自动部署向导。');
                        }
                    }, '❌ 取消')
                ])
            ]);

            // Automatically load router public key on card render
            callGetRouterSshKey().then(res => {
                const d = (res && res.result && typeof res.result === 'object') ? res.result : (res || {});
                const ta = card.querySelector('#vps-auth-cmd');
                const loadingSpan = card.querySelector('#vps-key-loading');
                if (d.auth_cmd) {
                    if (ta) ta.value = d.auth_cmd;
                    if (loadingSpan) loadingSpan.innerText = '已就绪 (Ed25519 椭圆曲线公钥)';
                } else {
                    if (ta) ta.value = '未获取到公钥命令，请点击“查看免密授权命令”重试';
                    if (loadingSpan) loadingSpan.innerText = '公钥返回为空';
                }
            }).catch(e => {
                const ta = card.querySelector('#vps-auth-cmd');
                const loadingSpan = card.querySelector('#vps-key-loading');
                if (ta) ta.value = '公钥获取失败: ' + ((e && e.message) || e);
                if (loadingSpan) loadingSpan.innerText = '公钥获取失败';
            });

            // Automatically load and link managed VPS servers
            callGetVpsServers().then(res => {
                const servers = (res && res.servers) || [];
                const sel = card.querySelector('#vps-pen-server-select');
                if (sel && servers.length > 0) {
                    servers.forEach(s => {
                        const opt = E('option', { 'value': s.id }, `${s.name || '未命名'} (${s.host}:${s.port})`);
                        sel.appendChild(opt);
                    });

                    const targetNorm = (param.vps_ip || '').toLowerCase().trim();
                    let matched = servers.find(s =>
                        (s.name && s.name.toLowerCase() === targetNorm) ||
                        (s.host && s.host === targetNorm) ||
                        (s.id && s.id === targetNorm)
                    );

                    if (!matched && servers.length > 0 && (!targetNorm || targetNorm === 'root' || targetNorm === '1.2.3.4')) {
                        matched = servers[0];
                    }

                    if (matched) {
                        sel.value = matched.id;
                        const ipInput = card.querySelector('#vps-input-ip');
                        const portInput = card.querySelector('#vps-input-port');
                        const userInput = card.querySelector('#vps-input-user');
                        if (ipInput) ipInput.value = matched.host;
                        if (portInput) portInput.value = matched.port || '22';
                        if (userInput) userInput.value = matched.user || 'root';
                    }

                    sel.addEventListener('change', function() {
                        const s = servers.find(item => item.id === this.value);
                        if (s) {
                            const ipInput = card.querySelector('#vps-input-ip');
                            const portInput = card.querySelector('#vps-input-port');
                            const userInput = card.querySelector('#vps-input-user');
                            if (ipInput) ipInput.value = s.host;
                            if (portInput) portInput.value = s.port || '22';
                            if (userInput) userInput.value = s.user || 'root';
                        }
                    });
                }
            }).catch(e => {
                console.warn('Failed to load vps servers in pen card', e);
            });

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append VPS xkcptun Deployment Card (SSH Passwordless deb Package Automation)
        function appendVpsXkcptunCard(param) {
            const vpsIp = (param.vps_ip && param.vps_ip !== '1.2.3.4') ? param.vps_ip : '';
            const vpsUser = param.vps_user || 'root';
            const vpsPort = param.vps_port || '22';
            const listenPort = param.listen_port || '9089';
            const mode = param.mode || 'fast3';

            const card = E('div', {
                'class': 'vps-xkcptun-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #3b82f6; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '⚡'),
                        E('span', {}, 'VPS 网络加速服务端一键安装 (xkcptun deb 自动化)')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 6px; align-items: center;' }, [
                        E('span', { 'style': 'background: rgba(16,185,129,0.12); color: #059669; padding: 3px 8px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid rgba(16,185,129,0.3);' }, '🐧 仅限 Ubuntu / Debian (deb 包)'),
                        E('span', { 'style': 'background: rgba(59,130,246,0.15); color: #3b82f6; padding: 3px 8px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid rgba(59,130,246,0.3);' }, '📦 官方 deb 包 · systemd 守护')
                    ])
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 14px; line-height: 1.5;' }, [
                    E('div', { 'style': 'margin-bottom: 6px;' }, param.explanation || '通过 SSH 免密在远端 Debian/Ubuntu VPS 上自动拉取官方 xkcptun-server deb 安装包，全自动部署服务端并同步配置路由器加速客户端。'),
                    E('div', { 'style': 'background: #fffbeb; border: 1px solid #fde68a; color: #92400e; padding: 6px 10px; border-radius: 6px; font-size: 12px;' }, '⚠️ <strong>系统限制提示</strong>：该自动化部署基于 deb 官方安装包，目标服务器操作系统<strong>必须为 Ubuntu 或 Debian</strong>。')
                ]),

                // Step 1: VPS Authorization Command
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between;' }, [
                        E('span', {}, '第 1 步：在 VPS 终端执行免密授权命令 (如已授权可直接跳过)'),
                        E('span', { 'id': 'xkcp-vps-key-loading', 'style': 'font-size: 11px; color: var(--cw-text-muted); font-weight: normal;' }, '正在获取路由器公钥...')
                    ]),
                    E('div', { 'style': 'font-size: 12px; color: var(--cw-text-muted); margin-bottom: 6px;' }, '说明：请先通过 SSH 登录您的 VPS 终端，粘贴并执行下方一行授权命令：'),
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('textarea', {
                            'id': 'xkcp-vps-auth-cmd',
                            'readonly': 'readonly',
                            'style': 'flex: 1; height: 52px; font-family: monospace; font-size: 11px; background: var(--cw-input-bg); color: var(--cw-input-text); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; resize: none; outline: none;'
                        }, '正在生成路由器专属 Ed25519 密钥...'),
                        E('button', {
                            'type': 'button',
                            'id': 'btn-xkcp-copy-auth-cmd',
                            'class': 'btn cbi-button',
                            'style': 'background: #3b82f6; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-size: 12px; cursor: pointer; white-space: nowrap; font-weight: 600;',
                            'click': function(ev) {
                                const ta = card.querySelector('#xkcp-vps-auth-cmd');
                                if (ta && ta.value) {
                                    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                                        navigator.clipboard.writeText(ta.value);
                                    } else {
                                        ta.select();
                                        document.execCommand('copy');
                                    }
                                    ev.target.innerText = '✅ 已复制授权命令！';
                                    setTimeout(() => { ev.target.innerText = '📋 复制授权命令'; }, 2000);
                                }
                            }
                        }, '📋 复制授权命令')
                    ])
                ]),

                // Step 2: VPS Server Connection Parameters
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;' }, [
                        E('span', {}, '第 2 步：核对远端服务器与加速配置'),
                        E('div', { 'style': 'font-size: 12px; display: flex; align-items: center; gap: 6px;' }, [
                            E('span', { 'style': 'color: var(--cw-text-muted); font-weight: normal;' }, '已纳管服务器快捷载入:'),
                            E('select', {
                                'id': 'xkcp-vps-server-select',
                                'style': 'padding: 3px 8px; font-size: 11.5px; border-radius: 4px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            }, [
                                E('option', { 'value': '' }, '-- 选择已有服务器 --')
                            ])
                        ])
                    ]),
                    E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'VPS 公网 IP:'),
                            E('input', {
                                'id': 'xkcp-vps-input-ip',
                                'type': 'text',
                                'value': vpsIp,
                                'placeholder': '如 43.159.xx.xx',
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'SSH 用户名:'),
                            E('input', {
                                'id': 'xkcp-vps-input-user',
                                'type': 'text',
                                'value': vpsUser,
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'SSH 端口:'),
                            E('input', {
                                'id': 'xkcp-vps-input-port',
                                'type': 'number',
                                'value': vpsPort,
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'KCP 服务端 UDP 端口:'),
                            E('input', {
                                'id': 'xkcp-vps-input-lport',
                                'type': 'number',
                                'value': listenPort,
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '加速模式:'),
                            E('select', {
                                'id': 'xkcp-vps-input-mode',
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            }, [
                                E('option', { 'value': 'fast3', 'selected': mode === 'fast3' ? 'selected' : undefined }, 'fast3 (极速抗高丢包)'),
                                E('option', { 'value': 'fast2', 'selected': mode === 'fast2' ? 'selected' : undefined }, 'fast2 (进阶模式)'),
                                E('option', { 'value': 'fast', 'selected': mode === 'fast' ? 'selected' : undefined }, 'fast (快速模式)')
                            ])
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '预共享认证密钥 (Key):'),
                            E('input', {
                                'id': 'xkcp-vps-input-key',
                                'type': 'text',
                                'value': generateRandomHex(16),
                                'style': 'width: 100%; padding: 6px 10px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text); font-family: monospace;'
                            })
                        ])
                    ])
                ]),

                // Status message div
                E('div', {
                    'id': 'xkcp-vps-status-div',
                    'style': 'display: none; padding: 10px 14px; border-radius: 8px; margin-bottom: 12px; font-size: 12.5px; line-height: 1.5;'
                }),

                // Actions buttons
                E('div', { 'style': 'display: flex; gap: 10px; align-items: center; justify-content: flex-end;' }, [
                    E('button', {
                        'id': 'btn-xkcp-vps-test',
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const ip = (card.querySelector('#xkcp-vps-input-ip').value || '').trim();
                            const user = (card.querySelector('#xkcp-vps-input-user').value || 'root').trim();
                            const port = (card.querySelector('#xkcp-vps-input-port').value || '22').trim();
                            const statusDiv = card.querySelector('#xkcp-vps-status-div');

                            if (!ip) {
                                alert('请先输入 VPS 公网 IP 地址！');
                                return;
                            }

                            btn.disabled = true;
                            btn.innerText = '正在握手探测...';
                            statusDiv.style.display = 'block';
                            statusDiv.style.background = '#eff6ff';
                            statusDiv.style.border = '1px solid #bfdbfe';
                            statusDiv.style.color = '#1e40af';
                            statusDiv.innerHTML = `正在尝试通过 Ed25519 密钥连接 ${escapeHtml(user)}@${escapeHtml(ip)}:${escapeHtml(port)} 并探测权限与环境...`;

                            callTestVpsSsh(ip, port, user).then(res => {
                                btn.disabled = false;
                                btn.innerText = '🔍 测试免密连接';
                                if (res && res.connected) {
                                    statusDiv.style.background = '#f0fdf4';
                                    statusDiv.style.border = '1px solid #bbf7d0';
                                    statusDiv.style.color = '#15803d';
                                    statusDiv.innerHTML = `🎉 <strong>免密连接与管理员权限检查通过！</strong><br><span style="font-size: 12px;">已成功通过 Ed25519 公钥握手 VPS (${escapeHtml(user)}@${escapeHtml(ip)}:${escapeHtml(port)})，随时可以点击右侧一键部署。</span>`;
                                } else {
                                    statusDiv.style.background = '#fef2f2';
                                    statusDiv.style.border = '1px solid #fecaca';
                                    statusDiv.style.color = '#991b1b';
                                    statusDiv.innerHTML = `❌ <strong>连接失败：</strong>${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '🔍 测试免密连接';
                                statusDiv.style.background = '#fef2f2';
                                statusDiv.style.border = '1px solid #fecaca';
                                statusDiv.style.color = '#991b1b';
                                statusDiv.innerHTML = `❌ <strong>测试异常：</strong>${sanitizeHtml(err.message)}`;
                            });
                        }
                    }, '🔍 测试免密连接'),

                    E('button', {
                        'id': 'btn-xkcp-vps-deploy',
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const ip = (card.querySelector('#xkcp-vps-input-ip').value || '').trim();
                            const user = (card.querySelector('#xkcp-vps-input-user').value || 'root').trim();
                            const port = (card.querySelector('#xkcp-vps-input-port').value || '22').trim();
                            const lPort = (card.querySelector('#xkcp-vps-input-lport').value || '9089').trim();
                            const lMode = (card.querySelector('#xkcp-vps-input-mode').value || 'fast3').trim();
                            const lKey = (card.querySelector('#xkcp-vps-input-key').value || generateRandomHex(16)).trim();
                            const statusDiv = card.querySelector('#xkcp-vps-status-div');

                            if (!ip) {
                                alert('请先输入 VPS 公网 IP 地址！');
                                return;
                            }

                            btn.disabled = true;
                            let elapsed = 0;
                            btn.innerText = '⏳ 正在远程通过 deb 安装部署 (0s)...';
                            const timer = setInterval(() => {
                                elapsed++;
                                btn.innerText = `⏳ 正在远程通过 deb 安装部署 (${elapsed}s)...`;
                            }, 1000);

                            statusDiv.style.display = 'block';
                            statusDiv.style.background = '#eff6ff';
                            statusDiv.style.border = '1px solid #bfdbfe';
                            statusDiv.style.color = '#1e40af';
                            statusDiv.innerHTML = `⏳ 正在连接 VPS (${escapeHtml(user)}@${escapeHtml(ip)}) 下载并安装 xkcptun-server deb 软件包、写入 systemd 服务并启动路由器加速客户端...<br><span style="font-size:11px;color:#64748b;">（正常耗时 3~10 秒，若 VPS 缺少基础库会自动补齐依赖，请稍候）</span>`;

                            if (typeof L !== 'undefined' && L.env) L.env.rpctimeout = 180;
                            callDeployVpsXkcptun(ip, port, user, lPort, lKey, lMode, '1')
                                .then(pollVpsDeployJob)
                                .then(res => {
                                clearInterval(timer);
                                if (res && res.success) {
                                    btn.innerText = `✅ 部署完成并已连通 (${elapsed}s)！`;
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    statusDiv.style.background = '#f0fdf4';
                                    statusDiv.style.border = '1px solid #bbf7d0';
                                    statusDiv.style.color = '#15803d';
                                    statusDiv.innerHTML = `🎉 <strong>双端加速部署成功！</strong><br>KCP 加速服务器：<code>${escapeHtml(ip)}:${escapeHtml(lPort)}/udp</code> (模式: ${escapeHtml(lMode)})，路由器客户端已自动拉通。`;

                                    appendMessage('assistant', `🎉 **VPS xkcptun 网络加速服务端 (deb) 已成功自动部署并启动！**\n\n• **云端服务器**：\`${res.vps_user || user}@${res.vps_ip}:${res.listen_port}/udp\` (xkcp_server 已通过 deb 安装并注册为 systemd 系统自启服务)\n• **加速模式**：\`${res.mode || lMode}\` (FEC 容错: 开启)\n• **路由器客户端**：\`xkcptun\` 已自动配置对应远端 IP、端口与认证密钥并启动连接！\n\n您现在可以在「网络加速与分流」中享受极速抗丢包网络加速。`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '🚀 一键安装部署 (deb)';
                                    statusDiv.style.background = '#fef2f2';
                                    statusDiv.style.border = '1px solid #fecaca';
                                    statusDiv.style.color = '#991b1b';
                                    statusDiv.innerHTML = `❌ <strong>部署失败：</strong>${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                clearInterval(timer);
                                btn.disabled = false;
                                btn.innerText = '🚀 一键安装部署 (deb)';
                                statusDiv.style.background = '#fef2f2';
                                statusDiv.style.border = '1px solid #fecaca';
                                statusDiv.style.color = '#991b1b';
                                statusDiv.innerHTML = `❌ <strong>执行异常：</strong>${sanitizeHtml(err.message)}`;
                            });
                        }
                    }, '🚀 一键安装部署 (deb)'),

                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-reset',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消 VPS xkcptun 网络加速自动部署向导。');
                        }
                    }, '❌ 取消')
                ])
            ]);

            callGetRouterSshKey().then(res => {
                const d = (res && res.result && typeof res.result === 'object') ? res.result : (res || {});
                const ta = card.querySelector('#xkcp-vps-auth-cmd');
                const loadingSpan = card.querySelector('#xkcp-vps-key-loading');
                if (d.auth_cmd) {
                    if (ta) ta.value = d.auth_cmd;
                    if (loadingSpan) loadingSpan.innerText = '已就绪 (Ed25519 椭圆曲线公钥)';
                } else {
                    if (ta) ta.value = '未获取到公钥命令，请点击“查看免密授权命令”重试';
                    if (loadingSpan) loadingSpan.innerText = '公钥返回为空';
                }
            }).catch(e => {
                const ta = card.querySelector('#xkcp-vps-auth-cmd');
                const loadingSpan = card.querySelector('#xkcp-vps-key-loading');
                if (ta) ta.value = '公钥获取失败: ' + ((e && e.message) || e);
                if (loadingSpan) loadingSpan.innerText = '公钥获取失败';
            });

            // Automatically load and link managed VPS servers
            callGetVpsServers().then(res => {
                const servers = (res && res.servers) || [];
                const sel = card.querySelector('#xkcp-vps-server-select');
                if (sel && servers.length > 0) {
                    servers.forEach(s => {
                        const opt = E('option', { 'value': s.id }, `${s.name || '未命名'} (${s.host}:${s.port})`);
                        sel.appendChild(opt);
                    });

                    const targetNorm = (param.vps_ip || param.vps_target || '').toLowerCase().trim();
                    let matched = servers.find(s =>
                        (s.name && s.name.toLowerCase() === targetNorm) ||
                        (s.host && s.host === targetNorm) ||
                        (s.id && s.id === targetNorm)
                    );

                    if (!matched && servers.length > 0 && (!targetNorm || targetNorm === 'root' || targetNorm === '1.2.3.4')) {
                        matched = servers[0];
                    }

                    if (matched) {
                        sel.value = matched.id;
                        const ipInput = card.querySelector('#xkcp-vps-input-ip');
                        const portInput = card.querySelector('#xkcp-vps-input-port');
                        const userInput = card.querySelector('#xkcp-vps-input-user');
                        if (ipInput) ipInput.value = matched.host;
                        if (portInput) portInput.value = matched.port || '22';
                        if (userInput) userInput.value = matched.user || 'root';
                    }

                    sel.addEventListener('change', function() {
                        const s = servers.find(item => item.id === this.value);
                        if (s) {
                            const ipInput = card.querySelector('#xkcp-vps-input-ip');
                            const portInput = card.querySelector('#xkcp-vps-input-port');
                            const userInput = card.querySelector('#xkcp-vps-input-user');
                            if (ipInput) ipInput.value = s.host;
                            if (portInput) portInput.value = s.port || '22';
                            if (userInput) userInput.value = s.user || 'root';
                        }
                    });
                }
            }).catch(e => {
                console.warn('Failed to load vps servers in xkcp card', e);
            });

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append Router SSH Public Key & VPS Authorization Wizard Card
        function appendSshAuthKeyCard(data) {
            const d = (data && data.result && typeof data.result === 'object') ? data.result : (data || {});
            const pubkey = d.pubkey || '';
            const authCmd = d.auth_cmd || '';
            const keyType = (d.key_type || 'ed25519').toUpperCase();

            const card = E('div', {
                'class': 'ssh-auth-key-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #8b5cf6; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🔑'),
                        E('span', {}, '路由器专属 SSH 免密公钥与 VPS 授权向导')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 6px; align-items: center;' }, [
                        E('span', { 'style': 'background: rgba(139,92,246,0.15); color: #8b5cf6; padding: 3px 8px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid rgba(139,92,246,0.3);' }, `🔐 ${keyType} 高安全密钥`),
                        E('span', { 'style': 'background: rgba(16,185,129,0.12); color: #059669; padding: 3px 8px; border-radius: 12px; font-size: 11.5px; font-weight: 700; border: 1px solid rgba(16,185,129,0.3);' }, '⚡ 密码免交互 · BatchMode')
                    ])
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 14px; line-height: 1.5;' }, [
                    E('div', {}, '本台路由器已自动生成专属的高安全级别椭圆曲线 (Ed25519) 密钥对（存放于 <code>/etc/clawwrt/id_dropbear</code>）。'),
                    E('div', { 'style': 'margin-top: 4px; color: var(--cw-text-muted); font-size: 12px;' }, '💡 <strong>使用指引</strong>：请 SSH 登录您的 Linux VPS（云服务器）终端，将下方的一行授权命令粘贴并执行一次，小茶助手后续即可全自动为您部署加速与穿透服务，全程无需手动输入任何密码！')
                ]),

                // Section 1: One-click auth command
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 12.5px; color: var(--cw-text-main); margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between;' }, [
                        E('span', {}, '📋 VPS 终端一键授权指令 (推荐 · 自动创建 ~/.ssh 并追加公钥):'),
                        E('span', { 'style': 'font-size: 11px; color: #10b981; font-weight: 600;' }, '目录与文件权限已自动设为 700/600')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('textarea', {
                            'id': 'ssh-key-auth-cmd',
                            'readonly': 'readonly',
                            'style': 'flex: 1; height: 50px; font-family: monospace; font-size: 11px; background: var(--cw-input-bg); color: var(--cw-input-text); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; resize: none; outline: none;'
                        }, authCmd),
                        E('button', {
                            'type': 'button',
                            'class': 'btn cbi-button',
                            'style': 'background: #8b5cf6; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-size: 12px; cursor: pointer; white-space: nowrap; font-weight: 600;',
                            'click': function(ev) {
                                const ta = card.querySelector('#ssh-key-auth-cmd');
                                if (ta && ta.value) {
                                    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                                        navigator.clipboard.writeText(ta.value);
                                    } else {
                                        ta.select();
                                        document.execCommand('copy');
                                    }
                                    ev.target.innerText = '✅ 已复制授权命令！';
                                    setTimeout(() => { ev.target.innerText = '📋 复制授权命令'; }, 2000);
                                }
                            }
                        }, '📋 复制授权命令')
                    ])
                ]),

                // Section 2: Pure public key
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 12.5px; color: var(--cw-text-main); margin-bottom: 6px;' }, '🔑 路由器纯公钥 (id_dropbear.pub):'),
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('input', {
                            'type': 'text',
                            'readonly': 'readonly',
                            'id': 'ssh-pure-pubkey',
                            'style': 'flex: 1; font-family: monospace; font-size: 11px; background: var(--cw-input-bg); color: var(--cw-input-text); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; outline: none;',
                            'value': pubkey
                        }),
                        E('button', {
                            'type': 'button',
                            'class': 'btn cbi-button',
                            'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 6px 12px; border-radius: 6px; font-size: 12px; cursor: pointer; white-space: nowrap;',
                            'click': function(ev) {
                                const inp = card.querySelector('#ssh-pure-pubkey');
                                if (inp && inp.value) {
                                    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                                        navigator.clipboard.writeText(inp.value);
                                    } else {
                                        inp.select();
                                        document.execCommand('copy');
                                    }
                                    ev.target.innerText = '✅ 已复制公钥！';
                                    setTimeout(() => { ev.target.innerText = '📋 复制公钥'; }, 2000);
                                }
                            }
                        }, '📋 复制公钥')
                    ])
                ]),

                // Section 3: Live Verification Test
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 12.5px; color: var(--cw-text-main); margin-bottom: 8px; display: flex; justify-content: space-between; align-items: center;' }, [
                        E('span', {}, '🔍 实时免密连通性测试 (在 VPS 终端执行上方授权命令后，点击此处验证):'),
                        E('div', { 'style': 'font-size: 11.5px; display: flex; align-items: center; gap: 4px;' }, [
                            E('span', { 'style': 'color: var(--cw-text-muted);' }, '快捷载入:'),
                            E('select', {
                                'id': 'ssh-vps-server-select',
                                'style': 'padding: 2px 6px; font-size: 11px; border-radius: 4px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            }, [
                                E('option', { 'value': '' }, '-- 选择已有服务器 --')
                            ])
                        ])
                    ]),
                    E('div', { 'class': 'cw-grid-4-auto', 'style': 'display: grid; grid-template-columns: 2fr 1fr 1fr auto; gap: 8px; align-items: end;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, 'VPS IP:'),
                            E('input', {
                                'id': 'ssh-test-input-ip',
                                'type': 'text',
                                'placeholder': '如 43.159.xx.xx',
                                'style': 'width: 100%; padding: 5px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '用户:'),
                            E('input', {
                                'id': 'ssh-test-input-user',
                                'type': 'text',
                                'value': 'root',
                                'style': 'width: 100%; padding: 5px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 2px;' }, '端口:'),
                            E('input', {
                                'id': 'ssh-test-input-port',
                                'type': 'number',
                                'value': '22',
                                'style': 'width: 100%; padding: 5px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                            })
                        ]),
                        E('button', {
                            'id': 'btn-ssh-test-action',
                            'type': 'button',
                            'class': 'btn cbi-button',
                            'style': 'background: #3b82f6; color: #fff; border: none; padding: 6px 14px; border-radius: 5px; font-size: 12px; cursor: pointer; font-weight: 600; height: 30px;',
                            'click': function(ev) {
                                const btn = ev.target;
                                const ip = (card.querySelector('#ssh-test-input-ip').value || '').trim();
                                const user = (card.querySelector('#ssh-test-input-user').value || 'root').trim();
                                const port = (card.querySelector('#ssh-test-input-port').value || '22').trim();
                                const statusDiv = card.querySelector('#ssh-test-status-div');

                                if (!ip) {
                                    alert('请先输入 VPS 公网 IP 地址！');
                                    return;
                                }

                                btn.disabled = true;
                                btn.innerText = '探测中...';
                                statusDiv.style.display = 'block';
                                statusDiv.style.background = '#eff6ff';
                                statusDiv.style.border = '1px solid #bfdbfe';
                                statusDiv.style.color = '#1e40af';
                                statusDiv.innerHTML = `正在向 ${escapeHtml(user)}@${escapeHtml(ip)}:${escapeHtml(port)} 尝试通过 Ed25519 密钥连接...`;

                                callTestVpsSsh(ip, port, user).then(res => {
                                    btn.disabled = false;
                                    btn.innerText = '🔍 测试免密连接';
                                    if (res && res.connected) {
                                        statusDiv.style.background = '#f0fdf4';
                                        statusDiv.style.border = '1px solid #bbf7d0';
                                        statusDiv.style.color = '#15803d';
                                        statusDiv.innerHTML = `🎉 <strong>免密连接成功！</strong>已自动保存该 VPS（<code>${sanitizeHtml(ip)}:${sanitizeHtml(port)}</code>）${res.sudo_ok === false ? ' (未检测到 sudo 提权，若非 root 用户请确保有 sudo 权限)' : ' (已具备管理员权限，可随时进行一键部署)'}`;
                                        if (typeof conversationHistory !== 'undefined' && Array.isArray(conversationHistory)) {
                                            conversationHistory.push({
                                                role: 'assistant',
                                                content: `【系统记录】用户已测试并通过 VPS 免密连接：${user}@${ip}:${port}，已保存到服务器列表。后续配置 xkcptun/xfrpc 请使用该真实 VPS IP (${ip})，切勿使用默认占位 IP 1.2.3.4。`
                                            });
                                        }
                                    } else {
                                        statusDiv.style.background = '#fef2f2';
                                        statusDiv.style.border = '1px solid #fecaca';
                                        statusDiv.style.color = '#991b1b';
                                        statusDiv.innerHTML = `❌ <strong>连接失败：</strong>${sanitizeHtml((res && res.message) || '未通过免密握手，请确认已在 VPS 执行授权命令')}`;
                                    }
                                }).catch(err => {
                                    btn.disabled = false;
                                    btn.innerText = '🔍 测试免密连接';
                                    statusDiv.style.background = '#fef2f2';
                                    statusDiv.style.border = '1px solid #fecaca';
                                    statusDiv.style.color = '#991b1b';
                                    statusDiv.innerHTML = `❌ <strong>异常：</strong>${sanitizeHtml(err.message)}`;
                                });
                            }
                        }, '🔍 测试免密连接')
                    ]),
                    E('div', {
                        'id': 'ssh-test-status-div',
                        'style': 'display: none; padding: 8px 12px; border-radius: 6px; margin-top: 10px; font-size: 12px;'
                    })
                ]),

                // Next Step Action: Deploy Acceleration
                E('div', { 'style': 'display: flex; gap: 10px; align-items: center; justify-content: flex-end;' }, [
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; font-size: 13px; font-weight: 600;',
                        'click': function() {
                            const ip = (card.querySelector('#ssh-test-input-ip').value || '').trim();
                            const user = (card.querySelector('#ssh-test-input-user').value || 'root').trim();
                            const port = (card.querySelector('#ssh-test-input-port').value || '22').trim();
                            appendVpsXkcptunCard({ vps_ip: ip, vps_user: user, vps_port: port, explanation: '已完成 VPS 免密授权，现在可以一键在 VPS 上部署 xkcptun 网络加速服务端。' });
                        }
                    }, '🚀 下一步：在 VPS 部署网络加速服务端 (deb)'),
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 8px 14px; border-radius: 6px; cursor: pointer; font-size: 13px;',
                        'click': function() { card.remove(); }
                    }, '收起')
                ])
            ]);

            const authCmdTa = card.querySelector('#ssh-key-auth-cmd');
            if (authCmdTa) authCmdTa.value = authCmd;
            if (!authCmd) {
                callGetRouterSshKey().then(res => {
                    const rd = (res && res.result && typeof res.result === 'object') ? res.result : (res || {});
                    if (authCmdTa) authCmdTa.value = rd.auth_cmd || '未获取到授权命令';
                    const pkInp = card.querySelector('#ssh-pure-pubkey');
                    if (pkInp && rd.pubkey) pkInp.value = rd.pubkey;
                }).catch(err => {
                    if (authCmdTa) authCmdTa.value = '获取授权命令失败: ' + ((err && err.message) || err);
                });
            }

            // Populate managed servers
            callGetVpsServers().then(res => {
                const servers = (res && res.servers) || [];
                const sel = card.querySelector('#ssh-vps-server-select');
                if (sel && servers.length > 0) {
                    servers.forEach(s => {
                        const opt = E('option', { 'value': s.id }, `${s.name || '未命名'} (${s.host}:${s.port})`);
                        sel.appendChild(opt);
                    });
                    sel.addEventListener('change', function() {
                        const s = servers.find(item => item.id === this.value);
                        if (s) {
                            const ipInput = card.querySelector('#ssh-test-input-ip');
                            const portInput = card.querySelector('#ssh-test-input-port');
                            const userInput = card.querySelector('#ssh-test-input-user');
                            if (ipInput) ipInput.value = s.host;
                            if (portInput) portInput.value = s.port || '22';
                            if (userInput) userInput.value = s.user || 'root';
                        }
                    });
                }
            }).catch(() => {});

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append VPS Service Uninstall Confirmation Card (Safe Remote Teardown)
        function appendRegisterAwasDeviceCard(param) {
            const vpsTarget = param.vps_target || '';
            const deviceId = param.device_id || '';
            const gatewayId = param.gateway_id || '';
            const channel = param.channel || '';
            const onceAuth = param.once_auth !== undefined ? String(param.once_auth) : '0';

            const card = E('div', {
                'class': 'awas-register-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #0284c7; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '☁️'),
                        E('span', {}, '注册设备到云端 awas 数据库')
                    ]),
                    E('span', { 'style': 'background: rgba(2,132,199,0.15); color: #0284c7; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid rgba(2,132,199,0.3);' }, 'SSH 免密入库')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-main); margin-bottom: 12px; line-height: 1.6;' }, [
                    deviceId ? E('div', {}, [E('strong', {}, '设备 ID (DeviceID)：'), E('code', {}, deviceId)]) : '',
                    gatewayId ? E('div', {}, [E('strong', {}, '网关 ID (GatewayID)：'), E('code', {}, gatewayId)]) : '',
                    channel ? E('div', {}, [E('strong', {}, '渠道 (Channel)：'), E('code', {}, channel)]) : '',
                    E('div', {}, [E('strong', {}, '一键免认证 (onceAuth)：'), E('span', {}, onceAuth === '1' ? '开启' : '关闭')]),
                    param.explanation ? E('div', { 'style': 'margin-top: 6px; color: var(--cw-text-muted);' }, param.explanation) : ''
                ]),

                // Step 1: Cloud VPS SSH passwordless auth command
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 12px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 12.5px; color: var(--cw-text-main); margin-bottom: 6px; display: flex; align-items: center; justify-content: space-between;' }, [
                        E('span', {}, '第 1 步：在云端认证服务器终端执行免密授权 (如已授权可跳过)'),
                        E('span', { 'id': 'awas-vps-key-loading', 'style': 'font-size: 11px; color: var(--cw-text-muted); font-weight: normal;' }, '正在获取路由器公钥...')
                    ]),
                    E('div', { 'style': 'display: flex; gap: 8px; align-items: center;' }, [
                        E('textarea', {
                            'id': 'awas-vps-auth-cmd',
                            'readonly': 'readonly',
                            'style': 'flex: 1; height: 50px; font-family: monospace; font-size: 11px; background: var(--cw-input-bg); color: var(--cw-input-text); border: 1px solid var(--cw-border); border-radius: 6px; padding: 6px 10px; resize: none; outline: none;'
                        }, '正在生成路由器专属 Ed25519 密钥...'),
                        E('button', {
                            'type': 'button',
                            'class': 'btn cbi-button',
                            'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; font-size: 12px; cursor: pointer; white-space: nowrap; font-weight: 600;',
                            'click': function(ev) {
                                const ta = card.querySelector('#awas-vps-auth-cmd');
                                if (ta && ta.value) {
                                    if (window.isSecureContext && navigator.clipboard && navigator.clipboard.writeText) {
                                        navigator.clipboard.writeText(ta.value);
                                    } else {
                                        ta.select();
                                        document.execCommand('copy');
                                    }
                                    ev.target.innerText = '✅ 已复制授权命令！';
                                    setTimeout(() => { ev.target.innerText = '📋 复制授权命令'; }, 2000);
                                }
                            }
                        }, '📋 复制授权命令')
                    ])
                ]),

                // Step 2: Select or enter cloud VPS SSH info + test connection
                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 12px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 12.5px; color: var(--cw-text-main); margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 6px;' }, [
                        E('span', {}, '第 2 步：选择或填写云端服务器 SSH 信息'),
                        E('select', {
                            'id': 'awas-vps-server-select',
                            'style': 'padding: 3px 8px; font-size: 11.5px; border-radius: 4px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);'
                        }, [
                            E('option', { 'value': '' }, '-- 选择已保存服务器或手动填写 --')
                        ])
                    ]),
                    E('div', { 'style': 'display: grid; grid-template-columns: 1.3fr 0.8fr 0.7fr auto; gap: 8px; align-items: end;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '云端服务器 IP/域名'),
                            E('input', { 'type': 'text', 'id': 'awas-vps-ip', 'value': vpsTarget, 'placeholder': '如 kswifi.com 或 IP', 'style': 'width: 100%; padding: 6px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);' })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'SSH 用户名'),
                            E('input', { 'type': 'text', 'id': 'awas-vps-user', 'value': 'root', 'style': 'width: 100%; padding: 6px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);' })
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11px; color: var(--cw-text-muted); margin-bottom: 3px;' }, 'SSH 端口'),
                            E('input', { 'type': 'text', 'id': 'awas-vps-port', 'value': '22', 'style': 'width: 100%; padding: 6px 8px; font-size: 12px; border-radius: 5px; border: 1px solid var(--cw-border); background: var(--cw-input-bg); color: var(--cw-input-text);' })
                        ]),
                        E('button', {
                            'type': 'button',
                            'class': 'btn cbi-button',
                            'style': 'background: #10b981; color: #fff; border: none; padding: 6px 12px; border-radius: 5px; font-size: 12px; cursor: pointer; font-weight: 600; white-space: nowrap;',
                            'click': function(ev) {
                                const btn = ev.target;
                                const ip = (card.querySelector('#awas-vps-ip').value || '').trim();
                                const user = (card.querySelector('#awas-vps-user').value || 'root').trim();
                                const port = (card.querySelector('#awas-vps-port').value || '22').trim();
                                const statDiv = card.querySelector('#awas-reg-status');
                                if (!ip) { alert('请先填写云端服务器 IP 或域名！'); return; }
                                btn.disabled = true;
                                btn.innerText = '探测中...';
                                statDiv.style.display = 'block';
                                statDiv.style.background = '#eff6ff';
                                statDiv.style.border = '1px solid #bfdbfe';
                                statDiv.style.color = '#1e40af';
                                statDiv.innerText = `正在测试免密连接到 ${user}@${ip}:${port}...`;
                                callTestVpsSsh(ip, port, user).then(res => {
                                    btn.disabled = false;
                                    btn.innerText = '🔍 测试免密连接';
                                    if (res && res.connected) {
                                        statDiv.style.background = '#f0fdf4';
                                        statDiv.style.border = '1px solid #bbf7d0';
                                        statDiv.style.color = '#15803d';
                                        statDiv.innerHTML = `🎉 <strong>免密连接成功并已记住！</strong>现在可直接点击下方【确认注册到云端 awas】。`;
                                    } else {
                                        statDiv.style.background = '#fef2f2';
                                        statDiv.style.border = '1px solid #fecaca';
                                        statDiv.style.color = '#991b1b';
                                        statDiv.innerHTML = `❌ <strong>连接失败：</strong>${sanitizeHtml((res && res.message) || '请先在服务器终端执行第 1 步授权命令')}`;
                                    }
                                }).catch(err => {
                                    btn.disabled = false;
                                    btn.innerText = '🔍 测试免密连接';
                                    statDiv.style.background = '#fef2f2';
                                    statDiv.style.border = '1px solid #fecaca';
                                    statDiv.style.color = '#991b1b';
                                    statDiv.innerHTML = `❌ 测试异常: ${sanitizeHtml(err.message)}`;
                                });
                            }
                        }, '🔍 测试免密连接')
                    ])
                ]),

                E('div', { 'id': 'awas-reg-status', 'style': 'display: none; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; margin-bottom: 12px;' }),
                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'padding: 8px 16px; border-radius: 6px; font-size: 12.5px; cursor: pointer;',
                        'click': function() {
                            card.remove();
                            appendMessage('assistant', '已取消向云端 awas 注册设备。');
                        }
                    }, '取消'),
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button cbi-button-apply',
                        'style': 'background: #0284c7; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const statDiv = card.querySelector('#awas-reg-status');
                            const activeTarget = (card.querySelector('#awas-vps-ip').value || '').trim() || vpsTarget;
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在通过 SSH 写入 awas 数据库...';
                            statDiv.style.display = 'block';
                            statDiv.style.background = '#eff6ff';
                            statDiv.style.border = '1px solid #bfdbfe';
                            statDiv.style.color = '#1e40af';
                            statDiv.innerText = '正在连接云端 VPS 执行 add-device.js...';
                            callRegisterAwasDevice(activeTarget, deviceId, gatewayId, channel, '', '', onceAuth).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 已注册到云端 awas';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    statDiv.style.background = '#f0fdf4';
                                    statDiv.style.border = '1px solid #bbf7d0';
                                    statDiv.style.color = '#166534';
                                    statDiv.innerHTML = `🎉 ${sanitizeHtml(res.message || '注册成功')}`;
                                    appendMessage('assistant', `🎉 **设备已成功注册到云端 awas 数据库！**\n\n• **DeviceID**：\`${res.device_id}\`\n• **GatewayID**：\`${res.gateway_id}\`\n• **渠道**：\`${res.channel}\``);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '🛑 重试注册';
                                    statDiv.style.background = '#fef2f2';
                                    statDiv.style.border = '1px solid #fecaca';
                                    statDiv.style.color = '#991b1b';
                                    statDiv.innerHTML = `❌ 注册失败: ${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '🛑 重试注册';
                                statDiv.style.background = '#fef2f2';
                                statDiv.style.border = '1px solid #fecaca';
                                statDiv.style.color = '#991b1b';
                                statDiv.innerHTML = `❌ 执行异常: ${sanitizeHtml(err.message)}`;
                            });
                        }
                    }, '🚀 确认注册到云端 awas')
                ])
            ]);

            callGetRouterSshKey().then(res => {
                const d = (res && res.result && typeof res.result === 'object') ? res.result : (res || {});
                const ta = card.querySelector('#awas-vps-auth-cmd');
                const loadingSpan = card.querySelector('#awas-vps-key-loading');
                if (d.auth_cmd) {
                    if (ta) ta.value = d.auth_cmd;
                    if (loadingSpan) loadingSpan.innerText = '已就绪 (Ed25519 椭圆曲线公钥)';
                } else {
                    if (ta) ta.value = '未获取到公钥命令';
                    if (loadingSpan) loadingSpan.innerText = '公钥返回为空';
                }
            }).catch(e => {
                const loadingSpan = card.querySelector('#awas-vps-key-loading');
                if (loadingSpan) loadingSpan.innerText = '公钥获取失败';
            });

            callGetVpsServers().then(res => {
                const servers = (res && res.servers) || [];
                const sel = card.querySelector('#awas-vps-server-select');
                if (sel && servers.length > 0) {
                    servers.forEach(s => {
                        sel.appendChild(E('option', { 'value': s.id }, `${s.name || s.host} (${s.host}:${s.port})`));
                    });
                    const tNorm = vpsTarget.toLowerCase().trim();
                    let matched = servers.find(s =>
                        (s.name && s.name.toLowerCase() === tNorm) ||
                        (s.host && s.host.toLowerCase() === tNorm) ||
                        (s.id && s.id === tNorm)
                    );
                    if (!matched && servers.length === 1 && !tNorm) matched = servers[0];
                    if (matched) {
                        sel.value = matched.id;
                        card.querySelector('#awas-vps-ip').value = matched.host;
                        card.querySelector('#awas-vps-user').value = matched.user || 'root';
                        card.querySelector('#awas-vps-port').value = matched.port || '22';
                    }
                    sel.addEventListener('change', function() {
                        const s = servers.find(item => item.id === this.value);
                        if (s) {
                            card.querySelector('#awas-vps-ip').value = s.host;
                            card.querySelector('#awas-vps-user').value = s.user || 'root';
                            card.querySelector('#awas-vps-port').value = s.port || '22';
                        }
                    });
                }
            }).catch(() => {});

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        function appendVpsUninstallCard(param) {
            const vpsTarget = param.vps_target || '';
            const serviceType = param.service_type || 'xkcptun';
            const svcName = serviceType === 'xkcptun' ? 'xkcptun 弱网加速服务端 (deb / xkcp_server)' :
                           (serviceType === 'frps' ? 'frps 内网穿透服务端' : '所有远端服务');

            const card = E('div', {
                'class': 'vps-uninstall-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #ef4444; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🛑'),
                        E('span', {}, '远程 VPS 服务端卸载确认')
                    ]),
                    E('span', { 'style': 'background: rgba(239,68,68,0.15); color: #ef4444; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid rgba(239,68,68,0.3);' }, '⚠️ 高危移除操作')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 14px; line-height: 1.5;' }, param.explanation || `即将通过免密 SSH 登录并在 VPS [${vpsTarget}] 上彻底停止并卸载 ${svcName}。`),

                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '目标服务器:'),
                            E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); font-family: monospace;' }, vpsTarget || '未指定')
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '卸载服务:'),
                            E('div', { 'style': 'font-weight: 700; font-size: 13px; color: #ef4444;' }, svcName)
                        ])
                    ]),
                    E('div', { 'style': 'margin-top: 10px; font-size: 12px; color: var(--cw-text-muted); line-height: 1.4;' },
                        '执行动作：停止并禁用远程 systemd 服务、清理残留进程、卸载软件包与配置、恢复防火墙端口，并同步停用路由器本地客户端。'
                    )
                ]),

                E('div', {
                    'id': 'vps-uninst-status',
                    'style': 'display: none; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; margin-bottom: 12px;'
                }),

                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'padding: 8px 16px; border-radius: 6px; font-size: 12.5px; cursor: pointer;',
                        'click': function(ev) {
                            card.remove();
                            appendMessage('assistant', `已取消对 VPS [${vpsTarget}] 上 ${serviceType} 服务的卸载操作。`);
                        }
                    }, '放弃取消'),
                    E('button', {
                        'type': 'button',
                        'id': 'btn-exec-vps-uninstall',
                        'class': 'btn cbi-button',
                        'style': 'background: #dc2626; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const statDiv = card.querySelector('#vps-uninst-status');
                            btn.disabled = true;
                            btn.innerText = '⏳ 正在远程卸载中...';

                            statDiv.style.display = 'block';
                            statDiv.style.background = '#fef2f2';
                            statDiv.style.border = '1px solid #fecaca';
                            statDiv.style.color = '#991b1b';
                            statDiv.innerHTML = `⏳ 正在通过 SSH 免密登录 VPS [${escapeHtml(vpsTarget)}] 停止服务并清理残留...`;

                            callUninstallVpsService('', vpsTarget, '', '', '', serviceType).then(res => {
                                if (res && res.success) {
                                    btn.innerText = '✅ 卸载完成';
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    statDiv.style.background = '#f0fdf4';
                                    statDiv.style.border = '1px solid #bbf7d0';
                                    statDiv.style.color = '#166534';
                                    statDiv.innerHTML = `🎉 ${sanitizeHtml(res.message || '远程服务已彻底清理，本地客户端已同步停用。')}`;
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '🛑 重试卸载';
                                    statDiv.innerHTML = `❌ 卸载失败: ${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                btn.disabled = false;
                                btn.innerText = '🛑 重试卸载';
                                statDiv.innerHTML = `❌ 连接或执行异常: ${sanitizeHtml(err)}`;
                            });
                        }
                    }, `🛑 确认并立即从 VPS 卸载 ${serviceType}`)
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Append VPS Service Config Update Card (Safe Remote Config & Seamless Restart)
        function appendVpsServiceConfigCard(param) {
            const vpsTarget = param.vps_target || '';
            const service = param.service || 'frps';
            const svcTitle = service === 'xkcptun' ? 'xkcptun 弱网加速服务端' : 'frps 内网穿透服务端';

            // Build change preview items
            const changeItems = [];
            if (service === 'frps') {
                if (param.bind_port) changeItems.push({ label: '主监听端口 (bindPort)', val: param.bind_port });
                if (param.token) changeItems.push({ label: '认证密钥 (auth.token)', val: '****** (新密钥)' });
                if (param.vhost_http_port) changeItems.push({ label: 'Web 域名端口 (vhostHTTPPort)', val: param.vhost_http_port });
                if (param.vhost_https_port) changeItems.push({ label: 'HTTPS 域名端口 (vhostHTTPSPort)', val: param.vhost_https_port });
                if (param.allow_ports) changeItems.push({ label: '端口范围 (allowPorts)', val: param.allow_ports });
            } else {
                if (param.listen_port) changeItems.push({ label: 'UDP 监听端口 (local_port)', val: param.listen_port });
                if (param.key) changeItems.push({ label: '加速密钥 (key)', val: '****** (新密钥)' });
                if (param.mode) changeItems.push({ label: '加速模式 (mode)', val: param.mode });
                if (param.fec !== undefined && param.fec !== null) changeItems.push({ label: '前向纠错 (fec)', val: param.fec === '0' ? '关闭' : '开启' });
            }

            const card = E('div', {
                'class': 'vps-config-card',
                'style': 'background: var(--cw-bg-card); border: 2px solid #3b82f6; border-radius: 12px; padding: 18px 20px; margin: 12px 0; box-shadow: var(--cw-card-shadow);'
            }, [
                E('div', { 'style': 'display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; border-bottom: 1px solid var(--cw-border); padding-bottom: 8px;' }, [
                    E('div', { 'style': 'font-weight: 700; font-size: 15px; color: var(--cw-text-main); display: flex; align-items: center; gap: 8px;' }, [
                        E('span', { 'style': 'font-size: 18px;' }, '🛠️'),
                        E('span', {}, '远程 VPS 服务端配置修改确认')
                    ]),
                    E('span', { 'style': 'background: rgba(59,130,246,0.15); color: #3b82f6; padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 700; border: 1px solid rgba(59,130,246,0.3);' }, '☁️ 端云免密协同')
                ]),
                E('div', { 'style': 'font-size: 13px; color: var(--cw-text-sub); margin-bottom: 14px; line-height: 1.5;' }, param.explanation || `即将通过免密 SSH 登录并在 VPS [${vpsTarget}] 上更新 ${svcTitle} 的配置文件，并执行平滑重启。`),

                E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 12px 14px; margin-bottom: 14px;' }, [
                    E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; margin-bottom: 10px;' }, [
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '目标服务器:'),
                            E('div', { 'style': 'font-weight: 700; font-size: 13px; color: var(--cw-text-main); font-family: monospace;' }, vpsTarget || '未指定')
                        ]),
                        E('div', {}, [
                            E('label', { 'style': 'display: block; font-size: 11.5px; color: var(--cw-text-muted); margin-bottom: 3px;' }, '配置服务:'),
                            E('div', { 'style': 'font-weight: 700; font-size: 13px; color: #2563eb;' }, svcTitle)
                        ])
                    ]),
                    changeItems.length > 0 ? E('div', { 'style': 'border-top: 1px dashed var(--cw-border); padding-top: 10px;' }, [
                        E('div', { 'style': 'font-size: 12px; font-weight: 700; color: var(--cw-text-main); margin-bottom: 6px;' }, '📝 提议变更参数列表:'),
                        E('div', { 'style': 'display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 8px;' },
                            changeItems.map(item => E('div', { 'style': 'background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); border-radius: 6px; padding: 6px 10px;' }, [
                                E('div', { 'style': 'font-size: 11px; color: var(--cw-text-muted);' }, item.label),
                                E('div', { 'style': 'font-size: 13px; font-weight: 700; color: #10b981; font-family: monospace; margin-top: 2px;' }, item.val)
                            ]))
                        )
                    ]) : null,
                    E('div', { 'style': 'margin-top: 10px; font-size: 11.5px; color: var(--cw-text-muted); line-height: 1.4;' },
                        '🛡️ 安全防护：修改前系统自动备份原配置。若新配置导致守护进程启动失败将毫秒级自动回滚；若修改了主监听端口或密钥，路由器本地客户端将自动同步保持连通。'
                    )
                ]),

                E('div', {
                    'id': 'vps-cfg-status',
                    'style': 'display: none; padding: 10px 14px; border-radius: 6px; font-size: 12.5px; margin-bottom: 12px;'
                }),

                E('div', { 'style': 'display: flex; gap: 10px; justify-content: flex-end;' }, [
                    E('button', {
                        'type': 'button',
                        'class': 'btn cbi-button',
                        'style': 'padding: 8px 16px; border-radius: 6px; font-size: 12.5px; cursor: pointer;',
                        'click': function(ev) {
                            card.remove();
                            appendMessage('assistant', `已取消对 VPS [${vpsTarget}] 上 ${svcTitle} 的配置修改操作。`);
                        }
                    }, '放弃取消'),
                    E('button', {
                        'type': 'button',
                        'id': 'btn-exec-vps-cfg-update',
                        'class': 'btn cbi-button',
                        'style': 'background: #2563eb; color: #fff; border: none; padding: 8px 20px; border-radius: 6px; font-size: 13px; font-weight: 700; cursor: pointer;',
                        'click': function(ev) {
                            const btn = ev.target;
                            const statDiv = card.querySelector('#vps-cfg-status');
                            btn.disabled = true;

                            let elapsed = 0;
                            btn.innerText = '⏳ 正在远程更新并平滑重启 (0s)...';
                            const timer = setInterval(() => {
                                elapsed++;
                                btn.innerText = `⏳ 正在远程更新并平滑重启 (${elapsed}s)...`;
                            }, 1000);

                            statDiv.style.display = 'block';
                            statDiv.style.background = '#eff6ff';
                            statDiv.style.border = '1px solid #bfdbfe';
                            statDiv.style.color = '#1e40af';
                            statDiv.innerHTML = `⏳ 正在通过 SSH 免密通道在 VPS [${escapeHtml(vpsTarget)}] 写入新配置文件并验证守护进程存活...`;

                            if (typeof L !== 'undefined' && L.env) L.env.rpctimeout = 180;
                            callUpdateVpsServiceConfig(
                                '', vpsTarget, '', '', '', service,
                                param.bind_port || '', param.token || '',
                                param.vhost_http_port || '', param.vhost_https_port || '',
                                param.allow_ports || '',
                                param.listen_port || '', param.key || '',
                                param.mode || '', param.fec || '',
                                param.raw_config || ''
                            ).then(res => {
                                clearInterval(timer);
                                if (res && res.success) {
                                    btn.innerText = `✅ 配置更新完成 (${elapsed}s)`;
                                    btn.style.background = '#16a34a';
                                    card.style.borderColor = '#16a34a';
                                    statDiv.style.background = '#f0fdf4';
                                    statDiv.style.border = '1px solid #bbf7d0';
                                    statDiv.style.color = '#166534';
                                    statDiv.innerHTML = `🎉 ${sanitizeHtml(res.message || '服务端配置已安全生效，平滑重启正常！')}`;

                                    appendMessage('assistant', `🎉 **VPS [${vpsTarget}] 上 ${svcTitle} 配置已成功安全更新并生效！**\n\n• **云端服务**：配置文件写入完成，systemd 守护进程平滑重启就绪\n• **路由器客户端**：已自动同步相应远端端口与参数，保持稳定连通！`);
                                } else {
                                    btn.disabled = false;
                                    btn.innerText = '🛑 重试更新';
                                    statDiv.style.background = '#fef2f2';
                                    statDiv.style.border = '1px solid #fecaca';
                                    statDiv.style.color = '#991b1b';
                                    statDiv.innerHTML = `❌ 更新失败: ${sanitizeHtml((res && res.message) || '未知错误')}`;
                                }
                            }).catch(err => {
                                clearInterval(timer);
                                btn.disabled = false;
                                btn.innerText = '🛑 重试更新';
                                statDiv.style.background = '#fef2f2';
                                statDiv.style.border = '1px solid #fecaca';
                                statDiv.style.color = '#991b1b';
                                statDiv.innerHTML = `❌ 连接或执行异常: ${sanitizeHtml(err && err.message ? err.message : err)}`;
                            });
                        }
                    }, `🚀 确认更新配置并平滑重启服务`)
                ])
            ]);

            chatWindow.appendChild(card);
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // Send Message & Tool Calling Loop
        function setSendButtonBusy(busy) {
            const sendBtn = document.getElementById('send-btn');
            if (!sendBtn) return;
            sendBtn.disabled = false;
            sendBtn.innerText = busy ? '停止' : '发送';
        }

        function stopGeneration() {
            chatStopRequested = true;
            if (chatAbort) {
                chatAbort.abort();
                chatAbort = null;
            }
        }

        async function sendMessage() {
            const input = document.getElementById('chat-input');
            if (chatBusy || !input || !input.value.trim()) return;

            const userText = input.value.trim();
            input.value = '';
            input.style.height = 'auto';

            const starterGrid = document.getElementById('cw-starter-grid');
            if (starterGrid) starterGrid.remove();

            // Natural language mode switching intercept
            if (/^(切换到?|开启|切为)?(专家模式|极客模式)$/i.test(userText)) {
                userModeUserOverridden = true;
                appendMessage('user', userText);
                messages.push({ role: 'user', content: userText });
                setUserMode('expert', false);
                return;
            }
            if (/^(切换到?|开启|切为)?(小白模式|新手模式|普通模式)$/i.test(userText)) {
                userModeUserOverridden = true;
                appendMessage('user', userText);
                messages.push({ role: 'user', content: userText });
                setUserMode('novice', false);
                return;
            }

            appendMessage('user', userText);
            messages.push({ role: 'user', content: userText });

            chatStopRequested = false;
            chatBusy = true;
            setSendButtonBusy(true);

            try {
                await processAgentTurn();
            } catch (err) {
                if (!(err && (err.name === 'AbortError' || err.aborted))) {
                    appendMessage('assistant', `⚠️ **AI 处理出错**: ${err.message}\n\n*提示: 请点击右上角【设置 API Key】检查 DeepSeek Key 是否正确配置，或检查路由器外网连通性。*`);
                }
            } finally {
                chatBusy = false;
                chatAbort = null;
                setSendButtonBusy(false);
            }
        }

        function getUtf8Bytes(str) {
            if (!str) return 0;
            if (typeof TextEncoder !== 'undefined') {
                return new TextEncoder().encode(str).length;
            }
            return encodeURI(str).split(/%..|./).length - 1;
        }

        function clipModelText(text, max) {
            const s = String(text || '');
            if (s.length <= max) return s;
            return s.slice(0, max) + '\n…(较早内容已省略)';
        }

        // Measure wire bytes when encoded inside JSON-RPC call params
        function estimateUbusPostBytes(messages) {
            try {
                const messagesJson = JSON.stringify(messages);
                const envelope = JSON.stringify([{
                    jsonrpc: '2.0',
                    id: 1,
                    method: 'call',
                    params: ['00000000000000000000000000000000', 'luci.clawwrt', 'call_deepseek', {
                        messages_json: messagesJson,
                        tools_json: ''
                    }]
                }]);
                return getUtf8Bytes(envelope);
            } catch (e) {
                return 0;
            }
        }

        // Keep the system prompt and newest turns. Tool JSON and message texts are clipped,
        // older tool rounds are dropped, and progressive clipping is applied if payload is large.
        // With 1MB uhttpd post buffer, safe limit is set to 500,000 bytes.
        function compactMessages(list) {
            const system = (list || []).find(m => m && m.role === 'system') || { role: 'system', content: getSystemPrompt(userMode) };
            system.content = getSystemPrompt(userMode);
            let toolLimit = 4000;
            let kept = (list || []).filter(m => m && m.role !== 'system').map(m => {
                if (m.role === 'tool')
                    return Object.assign({}, m, { content: clipModelText(m.content, toolLimit) });
                if (m.role === 'assistant' && m.content)
                    return Object.assign({}, m, { content: clipModelText(m.content, 4000) });
                if (m.role === 'user')
                    return Object.assign({}, m, { content: clipModelText(m.content, 4000) });
                return m;
            });

            const MAX_POST_SAFE_BYTES = 500000; // 500KB safe headroom for 1MB uhttpd

            // 1. Drop older conversation turns when total wire size exceeds safe limit
            while (kept.length > 2 && estimateUbusPostBytes([system].concat(kept)) > MAX_POST_SAFE_BYTES) {
                kept.shift();
                while (kept.length && kept[0].role === 'tool')
                    kept.shift();
            }

            // 2. Progressive tool compression fallback: if history is already minimal (<=2 items)
            // or still exceeds limit, aggressively shrink tool result outputs down to 500 chars
            while (estimateUbusPostBytes([system].concat(kept)) > MAX_POST_SAFE_BYTES && toolLimit > 500) {
                toolLimit = Math.max(500, Math.floor(toolLimit / 2));
                kept = kept.map(m => {
                    if (m.role === 'tool' && m.content) {
                        return Object.assign({}, m, { content: clipModelText(m.content, toolLimit) });
                    }
                    return m;
                });
            }

            const repaired = [];
            for (let i = 0; i < kept.length; i++) {
                const m = kept[i];
                if (m.role === 'tool')
                    continue;
                if (m.role === 'assistant' && Array.isArray(m.tool_calls) && m.tool_calls.length) {
                    const need = m.tool_calls.length;
                    const tools = [];
                    let j = i + 1;
                    while (j < kept.length && kept[j].role === 'tool' && tools.length < need) {
                        tools.push(kept[j]);
                        j++;
                    }
                    if (tools.length === need) {
                        repaired.push(m);
                        tools.forEach(t => repaired.push(t));
                    } else if (m.content) {
                        repaired.push({ role: 'assistant', content: m.content });
                    }
                    i = j - 1;
                } else {
                    repaired.push(m);
                }
            }
            return [system].concat(repaired);
        }

        function beginLiveReply() {
            const wrapper = E('div', {
                'class': 'cw-msg-row',
                'style': 'display: flex; gap: 12px; justify-content: flex-start;'
            });
            const avatar = E('div', {
                'class': 'cw-avatar',
                'style': 'width: 34px; height: 34px; border-radius: 8px; flex-shrink: 0; display: flex; align-items: center; justify-content: center; font-size: 18px; background: #0f172a; color: white;'
            }, '🍵');
            const column = E('div', {
                'class': 'cw-msg-col'
            });
            const reason = E('details', {
                'style': 'display: none; font-size: 12px; color: var(--cw-text-muted);'
            }, [
                E('summary', { 'style': 'cursor: pointer;' }, '思考过程'),
                E('div', { 'class': 'cw-reason-body', 'style': 'white-space: pre-wrap; margin-top: 4px;' }, '')
            ]);
            const bubble = E('div', {
                'class': 'chat-bubble assistant-bubble',
                'style': 'padding: 12px 16px; border-radius: 12px; font-size: 14px; line-height: 1.6; word-break: break-word; background: var(--cw-bg-ai-msg); color: var(--cw-text-main); border-top-left-radius: 2px; border: 1px solid var(--cw-border);'
            });
            bubble.innerText = '思考中…';
            column.appendChild(reason);
            column.appendChild(bubble);
            wrapper.appendChild(avatar);
            wrapper.appendChild(column);
            chatWindow.appendChild(wrapper);
            chatWindow.scrollTop = chatWindow.scrollHeight;
            return {
                wrapper: wrapper,
                reason: reason,
                reasonBody: reason.querySelector('.cw-reason-body'),
                bubble: bubble,
                sawContent: false
            };
        }

        function paintLiveReply(live, content, reasoning) {
            if (!live) return;
            if (reasoning && live.reasonBody) {
                live.reason.style.display = 'block';
                live.reasonBody.textContent = reasoning;
            }
            if (content) {
                live.sawContent = true;
                live.bubble.innerHTML = formatMarkdown(content);
            }
            chatWindow.scrollTop = chatWindow.scrollHeight;
        }

        // OpenAI-compatible SSE used by DeepSeek chat completions.
        // Tool-call deltas are accumulated and not executed until the stream ends.
        async function readChatSse(res) {
            if (!res.ok) {
                const errBody = await res.text();
                const error = new Error('HTTP ' + res.status + ': ' + errBody);
                if (res.status === 404 || res.status === 502)
                    error.fallback = true;
                throw error;
            }
            const ctype = (res.headers.get('content-type') || '').toLowerCase();
            if (ctype.indexOf('application/json') !== -1) {
                const errBody = await res.text();
                let message = errBody;
                try {
                    const parsed = JSON.parse(errBody);
                    if (parsed && parsed.message) message = parsed.message;
                } catch (e) {}
                throw new Error(message);
            }
            if (!res.body || !res.body.getReader)
                return res.json();

            const reader = res.body.getReader();
            const decoder = new TextDecoder();
            let buf = '';
            const assistant = { role: 'assistant', content: '', reasoning_content: '' };
            const toolMap = {};
            const live = beginLiveReply();

            function absorbDelta(delta) {
                if (!delta) return;
                if (delta.reasoning_content)
                    assistant.reasoning_content += delta.reasoning_content;
                if (delta.content)
                    assistant.content += delta.content;
                if (Array.isArray(delta.tool_calls)) {
                    delta.tool_calls.forEach(function(tc) {
                        const idx = tc.index != null ? tc.index : 0;
                        if (!toolMap[idx]) {
                            toolMap[idx] = {
                                id: '',
                                type: 'function',
                                function: { name: '', arguments: '' }
                            };
                        }
                        if (tc.id) toolMap[idx].id = tc.id;
                        if (tc.function) {
                            if (tc.function.name) toolMap[idx].function.name += tc.function.name;
                            if (tc.function.arguments) toolMap[idx].function.arguments += tc.function.arguments;
                        }
                    });
                }
                const toolStarted = Object.keys(toolMap).length > 0;
                paintLiveReply(live, toolStarted ? '' : assistant.content, assistant.reasoning_content);
                if (toolStarted && !assistant.content)
                    live.bubble.innerText = '正在准备查询…';
            }

            try {
                while (true) {
                    const chunk = await reader.read();
                    if (chunk.done) break;
                    buf += decoder.decode(chunk.value, { stream: true });
                    const lines = buf.split('\n');
                    buf = lines.pop();
                    lines.forEach(function(line) {
                        const trimmed = line.trim();
                        if (trimmed.indexOf('data:') !== 0) return;
                        const data = trimmed.slice(5).trim();
                        if (!data || data === '[DONE]') return;
                        try {
                            const json = JSON.parse(data);
                            const choice = json.choices && json.choices[0];
                            if (choice && choice.delta) absorbDelta(choice.delta);
                        } catch (e) {}
                    });
                }
            } catch (err) {
                if (!(err && err.name === 'AbortError')) throw err;
                assistant.aborted = true;
            }

            const tools = Object.keys(toolMap).sort(function(a, b) { return a - b; }).map(function(k) {
                return toolMap[k];
            }).filter(function(t) { return t.function && t.function.name; });
            if (tools.length) assistant.tool_calls = tools;
            if (!assistant.content) delete assistant.content;
            if (!assistant.reasoning_content) delete assistant.reasoning_content;
            const aborted = !!(assistant.aborted || chatStopRequested);
            delete assistant.aborted;
            return { aborted: aborted, live: live, choices: [{ message: assistant }] };
        }

        async function streamChatCompletion(targetUrl, requestPayload) {
            const ctrl = new AbortController();
            chatAbort = ctrl;
            let res;
            try {
                res = await fetch(targetUrl, {
                    method: 'POST',
                    signal: ctrl.signal,
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': 'Bearer ' + aiConfig.apiKey
                    },
                    body: JSON.stringify(Object.assign({}, requestPayload, { stream: true }))
                });
            } catch (err) {
                if (err && err.name === 'AbortError')
                    return { aborted: true, choices: [{ message: { role: 'assistant', content: '' } }] };
                throw err;
            }
            return readChatSse(res);
        }

        async function streamViaRouter(modelMessages) {
            const ctrl = new AbortController();
            chatAbort = ctrl;
            let res;
            try {
                const sid = (typeof L !== 'undefined' && L.env && L.env.sessionid) || '';
                res = await fetch('/cgi-bin/clawwrt-stream' + (sid ? '?sessionid=' + encodeURIComponent(sid) : ''), {
                    method: 'POST',
                    signal: ctrl.signal,
                    credentials: 'same-origin',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ sessionid: sid, messages: modelMessages, tools: getRouterTools(userMode) })
                });
            } catch (err) {
                if (err && err.name === 'AbortError')
                    return { aborted: true, choices: [{ message: { role: 'assistant', content: '' } }] };
                throw err;
            }
            return readChatSse(res);
        }

        function finishLiveReply(live, assistantMsg, aborted) {
            if (!live) {
                if (!aborted && assistantMsg && assistantMsg.content && !(assistantMsg.tool_calls && assistantMsg.tool_calls.length))
                    appendMessage('assistant', assistantMsg.content);
                return;
            }
            const text = (assistantMsg && assistantMsg.content) || '';
            const hasTools = !!(assistantMsg && assistantMsg.tool_calls && assistantMsg.tool_calls.length);
            if (aborted) {
                const shown = text ? (text + '\n\n*（已停止）*') : '已停止生成。';
                live.bubble.innerHTML = formatMarkdown(shown);
                saveHistory('assistant', shown);
                return;
            }
            if (hasTools) {
                if (text) {
                    live.bubble.innerHTML = formatMarkdown(text);
                    saveHistory('assistant', text);
                } else if (!live.reasonBody || !live.reasonBody.textContent) {
                    live.wrapper.parentNode && live.wrapper.parentNode.removeChild(live.wrapper);
                } else {
                    live.bubble.style.display = 'none';
                }
                return;
            }
            if (text) {
                live.bubble.innerHTML = formatMarkdown(text);
                saveHistory('assistant', text);
            } else {
                live.wrapper.parentNode && live.wrapper.parentNode.removeChild(live.wrapper);
            }
        }

        async function processAgentTurn() {
            // Check API Key
            if (!aiConfig.apiKey) {
                const aiSettings = await callGetAiSettings();
                if (aiSettings && aiSettings.has_key) {
                    // router has key configured, we can use proxy or ask for local key
                } else {
                    appendMessage('assistant', `💡 **尚未配置 DeepSeek API Key**\n\n请点击右上角的 **【⚙️ 设置 API Key】** 按钮输入您的 DeepSeek API Key（以 \`sk-\` 开头）。所有对话均直接与官方 API 安全连接，系统状态均在本地毫秒级执行。`);
                    openSettingsModal();
                    return;
                }
            }

            let loopCount = 0;
            const maxLoops = 5;

            while (loopCount < maxLoops) {
                if (chatStopRequested) {
                    appendMessage('assistant', '已停止生成。');
                    break;
                }
                loopCount++;

                // Prepare request body
                const modelMessages = compactMessages(messages);
                const currentTools = getRouterTools(userMode);
                const requestPayload = {
                    model: aiConfig.model || 'deepseek-flash',
                    messages: modelMessages,
                    tools: currentTools,
                    temperature: parseFloat(aiConfig.temperature) || 0.3
                };

                let responseData;

                async function callModel() {
                    const run = () => callDeepseekProxy(JSON.stringify(modelMessages), JSON.stringify(currentTools));
                    try {
                        return await run();
                    } catch (err) {
                        if (!err || !/No related RPC reply|XHR request/.test(err.message || ''))
                            throw err;
                        return await run();
                    }
                }

                // Browser key streams directly. Otherwise the router CGI streams SSE.
                // call_deepseek remains the fallback when the CGI is not installed.
                if (aiConfig.apiKey) {
                    responseData = await streamChatCompletion(normalizeApiUrl(aiConfig.apiUrl), requestPayload);
                } else {
                    try {
                        responseData = await streamViaRouter(modelMessages);
                    } catch (err) {
                        if (!err || !err.fallback) throw err;
                        const resProxy = await callModel();
                        if (chatStopRequested) {
                            appendMessage('assistant', '已停止生成。');
                            break;
                        }
                        if (resProxy.error || !resProxy.response)
                            throw new Error(resProxy.message || 'Router backend failed to call DeepSeek');
                        responseData = JSON.parse(decodeDeepseekBody(resProxy));
                    }
                }

                const choice = responseData.choices[0];
                const assistantMsg = choice.message;
                if (responseData.aborted) {
                    finishLiveReply(responseData.live, assistantMsg, true);
                    if (assistantMsg.content)
                        messages.push({ role: 'assistant', content: assistantMsg.content });
                    break;
                }
                finishLiveReply(responseData.live, assistantMsg, false);
                if (!assistantMsg.content && !assistantMsg.tool_calls)
                    assistantMsg.content = '';
                messages.push(assistantMsg);

                // Check for Tool Calls
                if (assistantMsg.tool_calls && assistantMsg.tool_calls.length > 0) {
                    for (const toolCall of assistantMsg.tool_calls) {
                        const fnName = toolCall.function.name;
                        let fnArgs = {};
                        try {
                            fnArgs = JSON.parse(toolCall.function.arguments);
                        } catch (e) {}

                        const argSummary = fnArgs.domain || fnArgs.mac || fnArgs.rule_name || fnArgs.vps_ip || fnArgs.service || fnArgs.action || fnArgs.package || fnArgs.mode || (fnArgs.enabled !== undefined ? (fnArgs.enabled === '1' ? '开启' : '关闭') : '') || '';
                        const indicator = appendToolIndicator(fnName, argSummary);
                        let toolResult = {};

                        try {
                            if (fnName === 'get_temperature') {
                                toolResult = await callGetTemperature();
                                appendTemperatureCard(toolResult);
                            } else if (fnName === 'get_security_check') {
                                toolResult = await callGetSecurityCheck();
                                appendSecurityCheckCard(toolResult);
                            } else if (fnName === 'get_interface_traffic') {
                                toolResult = await callGetInterfaceTraffic(fnArgs.interface || '');
                                appendInterfaceTrafficCard(toolResult);
                            } else if (fnName === 'get_network_overview') {
                                toolResult = await callGetNetworkOverview();
                                appendNetworkOverviewCard(toolResult);
                            } else if (fnName === 'propose_vlan_config') {
                                appendVlanProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'DSA VLAN 配置确认卡片已在界面生成，等待用户点击授权执行。' };
                            } else if (fnName === 'propose_dhcp_static') {
                                appendDhcpStaticProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'DHCP 静态 IP 绑定确认卡片已在界面生成，等待用户点击授权执行。' };
                            } else if (fnName === 'propose_port_forward') {
                                appendPortForwardProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: '防火墙端口转发确认卡片已在界面生成，等待用户点击授权执行。' };
                            } else if (fnName === 'list_apk_packages') {
                                const fullApkRes = await callListApkPackages(fnArgs.query || '', fnArgs.installed_only || '0');
                                appendApkListCard(fullApkRes);
                                const apkPkgs = (fullApkRes && fullApkRes.packages) ? fullApkRes.packages : [];
                                const instCount = apkPkgs.filter(p => p.installed).length;
                                toolResult = {
                                    success: !!(fullApkRes && fullApkRes.success),
                                    free_mb: fullApkRes ? fullApkRes.free_mb : 0,
                                    total_matched: fullApkRes ? (fullApkRes.total_matched || apkPkgs.length) : apkPkgs.length,
                                    installed_count: instCount,
                                    sample: apkPkgs.slice(0, 8).map(p => ({ name: p.name, installed: p.installed })),
                                    ui_note: '已在界面渲染完整交互式应用列表卡片（含搜索框、简介与一键安装按钮），请简短回复引导用户在卡片中操作即可，无需重复输出全部列表以节省 Token。'
                                };
                            } else if (fnName === 'propose_apk_action') {
                                appendApkProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'apk 软件管理确认卡片已在界面生成，等待用户点击授权执行。' };
                            } else if (fnName === 'get_wan_access') {
                                toolResult = await callGetWanAccess();
                                appendWanAccessCard(toolResult);
                            } else if (fnName === 'set_wan_access') {
                                appendWanAccessConfirmCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'WAN 侧远程管理端口修改确认卡片已在界面生成，等待用户显式点击确认授权。' };
                            } else if (fnName === 'manage_wan_access') {
                                if ((fnArgs.action || 'get') === 'set') {
                                    appendWanAccessConfirmCard(fnArgs);
                                    toolResult = { status: 'proposed_to_user', message: 'WAN 侧远程管理端口修改确认卡片已在界面生成，等待用户显式点击确认授权。' };
                                } else {
                                    toolResult = await callGetWanAccess();
                                    appendWanAccessCard(toolResult);
                                }
                            } else if (fnName === 'get_acceleration_status') {
                                toolResult = await callGetAccelerationStatus();
                                appendAccelerationCard(toolResult);
                            } else if (fnName === 'fix_acceleration_pipeline') {
                                appendFixAccelerationProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: '已在界面呈现全链路一键自愈与重建卡片，等待用户显式点击确认授权。' };
                            } else if (fnName === 'switch_acceleration_port') {
                                appendSwitchPortProposalCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: '已在界面呈现 UDP 端口跳跃优化确认卡片，等待用户显式点击确认授权。' };
                            } else if (fnName === 'get_penetration_status') {
                                toolResult = await callGetPenetrationStatus();
                            } else if (fnName === 'get_router_summary') {
                                toolResult = await callGetRouterSummary();
                            } else if (fnName === 'list_clients') {
                                toolResult = await callListClients();
                            } else if (fnName === 'get_services_status') {
                                toolResult = await callGetServicesStatus();
                            } else if (fnName === 'get_service_detail') {
                                toolResult = await callGetServiceDetail(fnArgs.service);
                            } else if (fnName === 'propose_service_config') {
                                appendServiceCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Service configuration card rendered. Waiting for user authorization.' };
                            } else if (fnName === 'manage_xdns_domain') {
                                if (['list', 'list_ips', 'list_sessions', 'stats', 'probe_udp'].indexOf(fnArgs.action) !== -1) {
                                    toolResult = await callManageXdnsDomain(fnArgs.action, fnArgs.domain || '', fnArgs.ip || '', fnArgs.ttl || '');
                                } else {
                                    appendXdnsDomainCard(fnArgs);
                                    toolResult = { status: 'proposed_to_user', message: 'Smart DNS domain/IP modification card rendered in UI. Waiting for user authorization.' };
                                }
                            } else if (fnName === 'manage_xkcptun_tunnel') {
                                if (fnArgs.action === 'list') {
                                    toolResult = await callManageXkcptunTunnel('list', '', '', '', '', '', '', '', '');
                                } else {
                                    appendXkcptunTunnelCard(fnArgs);
                                    toolResult = { status: 'proposed_to_user', message: 'KCP acceleration tunnel proposal card rendered in UI. Waiting for user authorization.' };
                                }
                            } else if (fnName === 'manage_portal_access' || fnName === 'manage_portal_whitelist') {
                                if (fnArgs.action === 'list') {
                                    toolResult = await callManagePortalAccess('list', '', '', '', '', '');
                                } else {
                                    appendPortalAccessCard(fnArgs);
                                    toolResult = { status: 'proposed_to_user', message: 'Portal access modification card rendered in UI. Waiting for user authorization.' };
                                }
                            } else if (fnName === 'manage_penetration_proxy') {
                                if (fnArgs.action === 'list') {
                                    toolResult = await callManagePenetrationProxy('list');
                                } else {
                                    appendPenetrationProxyCard(fnArgs);
                                    toolResult = { status: 'proposed_to_user', message: 'Penetration proxy rule card rendered in UI. Waiting for user authorization.' };
                                }
                            } else if (fnName === 'get_qos_status') {
                                toolResult = await callGetQosStatus();
                            } else if (fnName === 'propose_qos_limit') {
                                appendQosCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'QoS limit proposal card rendered. Waiting for user authorization.' };
                            } else if (fnName === 'get_l7_top') {
                                toolResult = await callGetL7Top();
                            } else if (fnName === 'get_wifi_info') {
                                toolResult = await callGetWifiInfo();
                            } else if (fnName === 'propose_wifi_config') {
                                appendWifiCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'WiFi configuration card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'get_wifi_roaming') {
                                toolResult = await callGetWifiRoaming();
                            } else if (fnName === 'propose_wifi_roaming') {
                                appendWifiRoamingCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Wi-Fi roaming configuration card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'diagnose_wifi_performance') {
                                toolResult = await callDiagnoseWifiPerformance();
                            } else if (fnName === 'propose_wifi_optimize') {
                                appendWifiOptimizeCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Wi-Fi optimization proposal card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'get_mesh_status') {
                                toolResult = await callGetMeshStatus();
                            } else if (fnName === 'propose_mesh_config') {
                                appendMeshConfigCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Mesh configuration proposal card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'discover_mesh_nodes') {
                                toolResult = await callDiscoverMeshNodes();
                            } else if (fnName === 'propose_pair_mesh_node') {
                                appendMeshPairNodeCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Mesh node pairing authorization card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'propose_unpair_mesh_node') {
                                appendMeshUnpairNodeCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Mesh node unpairing authorization card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'run_diagnostics') {
                                toolResult = await callRunDiagnostics(fnArgs.action, fnArgs.target);
                            } else if (fnName === 'uci_read') {
                                toolResult = await callUciRead(fnArgs.package);
                            } else if (fnName === 'propose_uci_change') {
                                appendDiffCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Proposal card rendered. Awaiting user click to apply.' };
                            } else if (fnName === 'get_network_tune') {
                                toolResult = await callGetNetworkTune();
                            } else if (fnName === 'propose_network_optimize') {
                                appendNetworkTuneCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Network optimization card rendered. Waiting for user authorization.' };
                            } else if (fnName === 'get_hw_offload_status') {
                                toolResult = await callGetHwOffloadStatus();
                            } else if (fnName === 'propose_hw_offload') {
                                appendHwOffloadCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Hardware acceleration card rendered in UI. Waiting for user authorization.' };
                            } else if (fnName === 'get_router_ssh_key') {
                                toolResult = await callGetRouterSshKey();
                                appendSshAuthKeyCard(toolResult);
                            } else if (fnName === 'get_vps_servers') {
                                toolResult = await callGetVpsServers();
                            } else if (fnName === 'test_vps_ssh') {
                                const vIp = String(fnArgs.vps_ip || '').trim();
                                const vPort = parseInt(fnArgs.vps_port || 22, 10);
                                const vUser = String(fnArgs.vps_user || 'root').trim();
                                if (!/^[A-Za-z0-9][A-Za-z0-9.:_-]{0,253}$/.test(vIp)) {
                                    toolResult = { connected: false, sudo_ok: false, message: 'VPS IP 地址格式无效' };
                                } else if (isNaN(vPort) || vPort < 1 || vPort > 65535) {
                                    toolResult = { connected: false, sudo_ok: false, message: 'VPS 端口无效 (必须为 1-65535)' };
                                } else if (!/^[A-Za-z_][A-Za-z0-9_.-]{0,31}$/.test(vUser)) {
                                    toolResult = { connected: false, sudo_ok: false, message: 'VPS 用户名格式无效' };
                                } else {
                                    toolResult = await callTestVpsSsh(vIp, vPort, vUser);
                                }
                            } else if (fnName === 'propose_vps_penetration') {
                                appendVpsPenetrationCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'VPS penetration deployment card rendered in UI. Awaiting user authorization and execution.' };
                            } else if (fnName === 'propose_vps_xkcptun') {
                                appendVpsXkcptunCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'VPS xkcptun acceleration deployment card rendered in UI. Awaiting user authorization and execution.' };
                            } else if (fnName === 'propose_vps_service_uninstall') {
                                appendVpsUninstallCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'VPS service uninstallation card rendered in UI. Awaiting user authorization and execution.' };
                            } else if (fnName === 'register_awas_device') {
                                appendRegisterAwasDeviceCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'Cloud awas device registration card rendered in UI. Awaiting user authorization and execution.' };
                            } else if (fnName === 'get_vps_service_config') {
                                const vTarget = fnArgs.vps_target || fnArgs.host || fnArgs.name || '';
                                const vSvc = fnArgs.service || 'xkcptun';
                                toolResult = await callGetVpsServiceConfig('', vTarget, '', '', '', vSvc, vTarget);
                            } else if (fnName === 'propose_vps_service_config') {
                                appendVpsServiceConfigCard(fnArgs);
                                toolResult = { status: 'proposed_to_user', message: 'VPS service configuration update card rendered in UI. Awaiting user authorization and execution.' };
                            } else {
                                toolResult = { error: `Unknown tool: ${fnName}` };
                            }
                        } catch (toolErr) {
                            toolResult = { error: toolErr.message };
                        }

                        const header = indicator.querySelector('.indicator-header');
                        if (header) {
                            const failed = !!(toolResult && (toolResult.error || toolResult.success === false || toolResult.success === 0));
                            dom.content(header, [
                                document.createTextNode(failed ? '❌ ' : '✅ '),
                                E('span', {
                                    'style': failed ? 'color: #b91c1c; font-weight: 600;' : 'color: #15803d; font-weight: 600;'
                                }, failed ? 'luci.clawwrt 调用失败' : '已通过 luci.clawwrt 成功获取事实数据'),
                                document.createTextNode(' '),
                                E('code', {
                                    'style': 'font-size: 11px; background: #e2e8f0; padding: 1px 5px; border-radius: 3px;'
                                }, 'ubus: ' + fnName)
                            ]);
                        }
                        
                        // Collapsible JSON raw result details
                        const details = E('details', { 'style': 'margin-top: 4px; font-size: 11px; color: #64748b; cursor: pointer;' }, [
                            E('summary', { 'style': 'outline: none;' }, '查看底层返回真实 JSON 数据'),
                            E('pre', { 'style': 'background: #1e293b; color: #38bdf8; padding: 8px; border-radius: 6px; margin-top: 4px; overflow-x: auto; font-size: 11px;' }, JSON.stringify(toolResult, null, 2))
                        ]);
                        indicator.appendChild(details);

                        messages.push({
                            role: 'tool',
                            tool_call_id: toolCall.id,
                            content: JSON.stringify(toolResult)
                        });
                    }
                    // Loop continues so DeepSeek can synthesize the tool result into natural language
                } else {
                    messages = compactMessages(messages);
                    break;
                }
            }
            messages = compactMessages(messages);
        }

        // Markdown Formatter (Powered by Marked.js for full GFM tables, code blocks, lists)
        function formatMarkdown(text) {
            if (!text) return '';
            const safe = String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
            const sanitizeMarkdownUrl = (url, allowMailto) => {
                const u = String(url || '').trim();
                if (!u) return '#';
                for (let i = 0; i < u.length; i++) {
                    const code = u.charCodeAt(i);
                    if (code <= 0x1f || code === 0x7f) return '#';
                }
                if (/^https?:\/\//i.test(u)) return u;
                if (u.startsWith('/') && !u.startsWith('//')) return u;
                if (u.startsWith('#')) return u;
                if (allowMailto && /^mailto:/i.test(u)) return u;
                return '#';
            };
            try {
                if (typeof marked !== 'undefined' && marked && marked.parse) {
                    return marked.parse(safe)
                        .replace(/\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi, (m, attr, dq, sq) => {
                            const raw = dq !== undefined ? dq : sq;
                            const clean = sanitizeMarkdownUrl(raw, attr.toLowerCase() === 'href');
                            return `${attr}="${clean}"`;
                        })
                        .replace(/<table([\s\S]*?)<\/table>/gi, '<div class="cw-table-wrap"><table$1</table></div>');
                }
            } catch (e) {
                console.error('Marked error:', e);
            }
            return safe.replace(/\n/g, '<br>');
        }

        // Refresh Metrics
        function refreshMetrics(isManual) {
            const btn = document.getElementById('btn-refresh-net');
            const btnCompact = document.getElementById('btn-refresh-net-compact');
            if (btn && isManual) btn.innerText = '⏳ 探测中...';
            if (btnCompact && isManual) btnCompact.innerText = '⏳';

            callGetRouterSummary().then(sum => {
                if (btn) btn.innerText = '🔄 重新测速';
                if (btnCompact) btnCompact.innerText = '🔄';
                if (!sum) return;

                const netCard = document.getElementById('metric-internet');
                const netDot = document.getElementById('net-status-dot');
                const netTitle = document.getElementById('net-status-text');
                const netDesc = document.getElementById('net-status-desc');

                const pillDot = document.getElementById('pill-internet-dot');
                const pillText = document.getElementById('pill-internet-text');

                if (sum.online && sum.dns_ok) {
                    if (netCard) { netCard.style.borderColor = '#86efac'; netCard.style.background = '#f0fdf4'; }
                    if (netDot) { netDot.style.background = '#16a34a'; netDot.style.boxShadow = '0 0 10px rgba(22, 163, 74, 0.7)'; }
                    if (netTitle) netTitle.innerHTML = '<span style="color: #15803d;">🟢 正常上网 · 互联网畅通</span>';
                    if (netDesc) netDesc.innerText = `外网延迟: ${sum.latency || '< 10ms'} · DNS 解析: 正常 · WAN: ${sum.wan_ip || '已连接'}`;

                    if (pillDot) { pillDot.style.background = '#16a34a'; pillDot.style.boxShadow = '0 0 6px rgba(22, 163, 74, 0.7)'; }
                    if (pillText) pillText.innerHTML = `<span style="color: #16a34a; font-weight: 700;">🟢 外网畅通</span> <span style="font-size: 11px; opacity: 0.85;">(${escapeHtml(sum.latency || '< 10ms')})</span>`;
                } else if (sum.online && !sum.dns_ok) {
                    if (netCard) { netCard.style.borderColor = '#fde047'; netCard.style.background = '#fefce8'; }
                    if (netDot) { netDot.style.background = '#ca8a04'; netDot.style.boxShadow = '0 0 10px rgba(202, 138, 4, 0.7)'; }
                    if (netTitle) netTitle.innerHTML = '<span style="color: #a16207;">🟡 IP 可通，但 DNS 异常</span>';
                    if (netDesc) netDesc.innerText = `外网 IP 正常 (${sum.wan_ip})，但域名解析失败，请检查 DNS 配置`;

                    if (pillDot) { pillDot.style.background = '#ca8a04'; pillDot.style.boxShadow = '0 0 6px rgba(202, 138, 4, 0.7)'; }
                    if (pillText) pillText.innerHTML = '<span style="color: #ca8a04; font-weight: 700;">🟡 DNS 异常</span>';
                } else {
                    if (netCard) { netCard.style.borderColor = '#fca5a5'; netCard.style.background = '#fef2f2'; }
                    if (netDot) { netDot.style.background = '#dc2626'; netDot.style.boxShadow = '0 0 10px rgba(220, 38, 38, 0.7)'; }
                    if (netTitle) netTitle.innerHTML = '<span style="color: #b91c1c;">🔴 无法上网 · 互联网已断开</span>';
                    if (netDesc) netDesc.innerText = '外网链路不可达，请检查网线插口或宽带拨号状态';

                    if (pillDot) { pillDot.style.background = '#dc2626'; pillDot.style.boxShadow = '0 0 6px rgba(220, 38, 38, 0.7)'; }
                    if (pillText) pillText.innerHTML = '<span style="color: #dc2626; font-weight: 700;">🔴 外网断开</span>';
                }

                const tiles = metricsBar.querySelectorAll('.metric-tile-sub');
                if (tiles.length >= 2) {
                    // Devices
                    const dVal1 = tiles[0].querySelector('.metric-val1');
                    const dVal2 = tiles[0].querySelector('.metric-val2');
                    if (dVal1) dVal1.innerText = `${sum.client_count || 0} 台设备在线`;
                    if (dVal2) dVal2.innerText = `网关: ${sum.lan_ip || '192.168.8.1'}`;

                    const pillDev = document.getElementById('pill-devices-text');
                    if (pillDev) pillDev.innerText = `${sum.client_count || 0} 台在线`;

                    // Hardware
                    const memUsed = sum.mem_total_kb ? Math.round((sum.mem_total_kb - sum.mem_free_kb) / sum.mem_total_kb * 100) : 0;
                    const hVal1 = tiles[1].querySelector('.metric-val1');
                    const hVal2 = tiles[1].querySelector('.metric-val2');
                    if (hVal1) hVal1.innerText = `${sum.board_model || 'chaWrt'}`;
                    const hwBadge = sum.hw_accel ? '⚡开启' : '关闭';
                    const tempText = (sum.cpu_temp && sum.cpu_temp !== '未知') ? ` | 核心: ${sum.cpu_temp}°C` : '';
                    if (hVal2) hVal2.innerText = `CPU 负载: ${sum.cpu_load || '0.00'}${tempText} | 内存: ${memUsed}% | 硬件加速: ${hwBadge}`;

                    const pillHw = document.getElementById('pill-hardware-text');
                    if (pillHw) {
                        const tempStr = (sum.cpu_temp && sum.cpu_temp !== '未知') ? `${sum.cpu_temp}°C` : '';
                        pillHw.innerText = tempStr ? `CPU ${tempStr} · 负载 ${sum.cpu_load || '0.00'}` : `负载 ${sum.cpu_load || '0.00'}`;
                    }
                }

                if (tiles.length >= 3) {
                    callGetSecurityCheck().then(sec => {
                        if (!sec) return;
                        const v1 = tiles[2].querySelector('.metric-val1');
                        const v2 = tiles[2].querySelector('.metric-val2');
                        const pillSec = document.getElementById('pill-security-text');

                        const scoreText = escapeHtml(sec.score);
                        if (sec.level === 'danger') {
                            if (v1) v1.innerHTML = `<span style="color: #dc2626; font-weight: 700;">⚠️ ${scoreText}/100 分 · 高危隐患</span>`;
                            if (v2) v2.innerText = `发现高危风险 · 点击排查`;
                            if (pillSec) pillSec.innerHTML = `<span style="color: #dc2626; font-weight: 600;">⚠️ ${scoreText}/100分 · 高危</span>`;
                        } else if (sec.level === 'warning') {
                            const subText = (sec.score >= 80) ? '基本良好' : '建议加固';
                            const pillText = (sec.score >= 80) ? '良好' : '需加固';
                            if (v1) v1.innerHTML = `<span style="color: #d97706; font-weight: 700;">⚠️ ${scoreText}/100 分 · ${escapeHtml(subText)}</span>`;
                            if (v2) v2.innerText = `加固建议 ${sec.warning_count} 项 · 点击排查`;
                            if (pillSec) pillSec.innerHTML = `<span style="color: #d97706; font-weight: 600;">⚠️ ${scoreText}/100分 · ${escapeHtml(pillText)}</span>`;
                        } else {
                            if (v1) v1.innerHTML = `<span style="color: #16a34a; font-weight: 700;">🟢 ${scoreText}/100 分 · 基线通过</span>`;
                            if (v2) v2.innerText = '核心基线全达标 · 点击体检';
                            if (pillSec) pillSec.innerHTML = `<span style="color: #16a34a; font-weight: 600;">🟢 ${scoreText}/100分 · 通过</span>`;
                        }
                    }).catch(function() {});
                }

                callGetInterfaceTraffic().then(trf => {
                    if (!trf) return;
                    const pillTrf = document.getElementById('pill-traffic-text');
                    const rxRate = escapeHtml(trf.total_rx_rate_fmt || (trf.wan && trf.wan.rx_rate_fmt) || '0 B/s');
                    const txRate = escapeHtml(trf.total_tx_rate_fmt || (trf.wan && trf.wan.tx_rate_fmt) || '0 B/s');
                    if (pillTrf) {
                        pillTrf.innerHTML = `<span style="font-weight: 600; color: var(--cw-text-main);">⚡ ↓ ${rxRate}  ↑ ${txRate}</span>`;
                    }
                    if (tiles.length >= 4) {
                        const tVal1 = tiles[3].querySelector('.metric-val1');
                        const tVal2 = tiles[3].querySelector('.metric-val2');
                        const rxTotal = trf.total_rx_bytes_fmt || (trf.wan && trf.wan.rx_bytes_fmt) || '0 B';
                        const txTotal = trf.total_tx_bytes_fmt || (trf.wan && trf.wan.tx_bytes_fmt) || '0 B';
                        if (tVal1) {
                            tVal1.innerHTML = `<span style="color: #0284c7; font-weight: 700;">↓ ${rxRate}</span> <span style="font-size: 13px; color: var(--cw-text-muted);">|</span> <span style="color: #10b981; font-weight: 700;">↑ ${txRate}</span>`;
                        }
                        if (tVal2) {
                            tVal2.innerText = `WAN 累计: ↓ ${rxTotal} / ↑ ${txTotal}`;
                        }
                    }
                }).catch(function() {});
            }).catch(e => {
                if (btn) btn.innerText = '🔄 重新测速';
                if (btnCompact) btnCompact.innerText = '🔄';
            });
        }

        // Settings Modal
        function openSettingsModal() {
            callGetAiSettings().then(saved => {
                const currentKey = '';

                const keyInput = E('input', {
                    'type': 'password',
                    'class': 'cbi-input-text',
                    'style': 'width: 100%; margin-top: 6px; font-family: monospace;',
                    'placeholder': saved && saved.has_key ? '已配置 (留空表示保持现有密钥)' : 'sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
                    'value': currentKey
                });

                let currentModel = (saved && saved.model) || aiConfig.model || 'deepseek-flash';
                if (currentModel !== 'deepseek-v4-pro') {
                    currentModel = 'deepseek-flash';
                }
                const modelSelect = E('select', {
                    'class': 'cbi-input-select',
                    'style': 'width: 100%; margin-top: 6px;'
                }, [
                    E('option', { 'value': 'deepseek-flash', 'selected': (currentModel === 'deepseek-flash') ? '' : null }, 'deepseek-flash (DeepSeek-V4.1 Flash 推荐 · 毫秒级极速响应/1M上下文)'),
                    E('option', { 'value': 'deepseek-v4-pro', 'selected': (currentModel === 'deepseek-v4-pro') ? '' : null }, 'deepseek-v4-pro (DeepSeek-V4 Pro 深度长链逻辑与高阶推理)')
                ]);
                modelSelect.value = currentModel;

                const urlInput = E('input', {
                    'type': 'text',
                    'class': 'cbi-input-text',
                    'style': 'width: 100%; margin-top: 6px;',
                    'placeholder': 'https://api.deepseek.com',
                    'value': aiConfig.apiUrl || 'https://api.deepseek.com/chat/completions'
                });

                let currentUserMode = (saved && saved.user_mode) || userMode || 'novice';
                const modeSelect = E('select', {
                    'class': 'cbi-input-select',
                    'style': 'width: 100%; margin-top: 6px;'
                }, [
                    E('option', { 'value': 'novice', 'selected': (currentUserMode === 'novice') ? '' : null }, '🌿 小白模式 (默认 · 通俗大白话 / 生活化比喻 / 省心一键自愈)'),
                    E('option', { 'value': 'expert', 'selected': (currentUserMode === 'expert') ? '' : null }, '⚡ 专家模式 (极客工程师 · 硬核内核指标 / L7 DPI 分析 / 底层架构推演)')
                ]);
                modeSelect.value = currentUserMode;

                const testResultDiv = E('div', {
                    'id': 'api-test-result',
                    'style': 'display: none; padding: 10px 14px; border-radius: 8px; font-size: 13px; margin-top: 14px; line-height: 1.5;'
                });

                const content = E('div', {}, [
                    E('div', { 'style': 'background: var(--cw-bg-subtle); border: 1px solid var(--cw-border); border-radius: 8px; padding: 10px 14px; margin-bottom: 14px; font-size: 12px; color: var(--cw-text-main);' }, [
                        E('strong', {}, '📌 官方文档规范提示 (参考 api-docs.deepseek.com)：'),
                        E('div', { 'style': 'margin-top: 4px;' }, [
                            '1. API Key 请在 ',
                            E('a', { 'href': 'https://platform.deepseek.com/api_keys', 'target': '_blank', 'style': 'color: #2563eb; text-decoration: underline;' }, 'DeepSeek 开放平台控制台'),
                            ' 申请，格式通常为 ',
                            E('code', { 'style': 'background: #dcfce7; padding: 1px 4px; border-radius: 4px;' }, 'sk-...'),
                            '；'
                        ]),
                        E('div', { 'style': 'margin-top: 2px;' }, '2. 官方接口地址：https://api.deepseek.com（会自动补齐 /chat/completions）；'),
                        E('div', { 'style': 'margin-top: 2px;' }, '3. 请求采用 Bearer Token 规范认证，所有交互均从本地直连，无第三方中转。')
                    ]),
                    E('div', { 'style': 'margin-bottom: 12px;' }, [
                        E('label', { 'style': 'font-weight: 600; font-size: 13px; color: var(--cw-text-main);' }, 'DeepSeek API Key (密钥):'),
                        keyInput
                    ]),
                    E('div', { 'style': 'margin-bottom: 12px;' }, [
                        E('label', { 'style': 'font-weight: 600; font-size: 13px; color: var(--cw-text-main);' }, '模型选择 (Model):'),
                        modelSelect
                    ]),
                    E('div', { 'style': 'margin-bottom: 12px;' }, [
                        E('label', { 'style': 'font-weight: 600; font-size: 13px; color: var(--cw-text-main);' }, 'Base URL / 端点地址:'),
                        urlInput
                    ]),
                    E('div', { 'style': 'margin-bottom: 12px;' }, [
                        E('label', { 'style': 'font-weight: 600; font-size: 13px; color: var(--cw-text-main);' }, '助手运行模式 (User Mode):'),
                        modeSelect
                    ]),
                    testResultDiv
                ]);

                ui.showModal('⚙️ 配置小茶助手 (DeepSeek AI 官方规范)', [
                    content,
                    E('div', { 'class': 'right', 'style': 'margin-top: 18px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;' }, [
                        E('button', {
                            'class': 'btn cbi-button',
                            'style': 'background: var(--cw-bg-secondary); color: var(--cw-text-main); border: 1px solid var(--cw-border); padding: 7px 14px; border-radius: 6px; font-size: 12px; cursor: pointer;',
                            'click': async function(ev) {
                                const btn = ev.target;
                                const testKey = keyInput.value.trim();
                                const testUrl = normalizeApiUrl(urlInput.value.trim() || 'https://api.deepseek.com');
                                const testModel = modelSelect.value;

                                if (!testKey && (!saved || !saved.has_key)) {
                                    testResultDiv.style.display = 'block';
                                    testResultDiv.style.background = '#fef2f2';
                                    testResultDiv.style.border = '1px solid #fecaca';
                                    testResultDiv.style.color = '#991b1b';
                                    testResultDiv.innerHTML = '❌ 请先输入 API Key 再进行测试！';
                                    return;
                                }

                                btn.disabled = true;
                                btn.innerText = '⏳ 测试连通中...';
                                testResultDiv.style.display = 'block';
                                testResultDiv.style.background = '#f8fafc';
                                testResultDiv.style.border = '1px solid #e2e8f0';
                                testResultDiv.style.color = '#475569';
                                testResultDiv.innerHTML = '正在向 DeepSeek 官方发送探针测试包...';

                                const tStart = Date.now();
                                try {
                                    const testPayload = {
                                        model: testModel,
                                        messages: [{ role: 'user', content: 'hi' }],
                                        max_tokens: 5,
                                        stream: false
                                    };

                                    let testResp;
                                    if (testKey) {
                                        testResp = await fetch(testUrl, {
                                            method: 'POST',
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'Authorization': `Bearer ${testKey}`
                                            },
                                            body: JSON.stringify(testPayload)
                                        });
                                    } else {
                                        // use router proxy
                                        const resProxy = await callDeepseekProxy(JSON.stringify([{ role: 'user', content: 'hi' }]), null);
                                        if (resProxy.http_code === 200) {
                                            testResp = { ok: true, status: 200 };
                                        } else {
                                            testResp = { ok: false, status: resProxy.http_code, text: async () => decodeDeepseekBody(resProxy) || resProxy.message };
                                        }
                                    }

                                    const tElapsed = Date.now() - tStart;
                                    if (testResp.ok) {
                                        testResultDiv.style.background = '#f0fdf4';
                                        testResultDiv.style.border = '1px solid #bbf7d0';
                                        testResultDiv.style.color = '#15803d';
                                        testResultDiv.innerHTML = `🎉 <strong>连接成功！API Key 认证通过</strong><br><span style="font-size: 12px; color: #166534;">响应延迟: ${escapeHtml(tElapsed)} ms · 模型 [${escapeHtml(testModel)}] 正常可用</span>`;
                                    } else {
                                        let errDetail = '';
                                        const rawErr = (typeof testResp.text === 'function') ? await testResp.text() : '';
                                        try {
                                            const errJson = rawErr ? JSON.parse(rawErr) : null;
                                            errDetail = (errJson && errJson.error) ? (errJson.error.message || JSON.stringify(errJson.error)) : (errJson ? JSON.stringify(errJson) : (rawErr || `HTTP ${testResp.status}`));
                                        } catch (e) {
                                            errDetail = rawErr || `HTTP ${testResp.status}`;
                                        }

                                        testResultDiv.style.background = '#fef2f2';
                                        testResultDiv.style.border = '1px solid #fecaca';
                                        testResultDiv.style.color = '#991b1b';

                                        if (testResp.status === 401) {
                                            testResultDiv.innerHTML = `❌ <strong>认证失败 (HTTP 401)：</strong><br>API Key 不正确或已过期失效，请检查是否完整复制了 sk- 字符串。`;
                                        } else if (testResp.status === 402) {
                                            testResultDiv.innerHTML = `❌ <strong>余额不足 (HTTP 402)：</strong><br>您的 DeepSeek 账户余额不足或欠费，请前往 platform.deepseek.com 充值。`;
                                        } else {
                                            testResultDiv.innerHTML = `❌ <strong>调用失败 (HTTP ${escapeHtml(testResp.status)})：</strong><br>${sanitizeHtml(errDetail)}`;
                                        }
                                    }
                                } catch (netErr) {
                                    testResultDiv.style.background = '#fef2f2';
                                    testResultDiv.style.border = '1px solid #fecaca';
                                    testResultDiv.style.color = '#991b1b';
                                    testResultDiv.innerHTML = `❌ <strong>网络连接异常：</strong><br>${sanitizeHtml(netErr.message)}（请确认路由器是否能正常访问外网）`;
                                } finally {
                                    btn.disabled = false;
                                    btn.innerText = '🧪 测试连通性';
                                }
                            }
                        }, '🧪 测试连通性'),
                        E('div', { 'style': 'display: flex; gap: 10px;' }, [
                            E('button', {
                                'class': 'btn cbi-button cbi-button-reset',
                                'click': ui.hideModal
                            }, '取消'),
                            E('button', {
                                'class': 'btn cbi-button cbi-button-apply',
                                'style': 'background: #2563eb; color: #fff;',
                                'click': function() {
                                    const newKey = keyInput.value.trim();
                                    const nextModel = modelSelect.value;
                                    const nextUrl = normalizeApiUrl(urlInput.value.trim() || 'https://api.deepseek.com');
                                    const nextMode = modeSelect.value;

                                    callSaveAiSettings(newKey, nextModel, nextUrl, "0.3", nextMode).then(res => {
                                        if (res && res.success === false) {
                                            ui.addNotification(null, E('p', '❌ ' + (res.message || '保存 AI 设置失败')), 'error');
                                            return;
                                        }
                                        aiConfig.apiKey = '';
                                        try { localStorage.removeItem('chawrt_deepseek_key'); } catch (e) {}
                                        aiConfig.model = nextModel;
                                        aiConfig.apiUrl = nextUrl;
                                        userModeUserOverridden = true;
                                        setUserMode(nextMode, true, true);
                                        ui.addNotification(null, E('p', '✅ DeepSeek AI 设置与运行模式已保存成功！'), 'info');
                                        ui.hideModal();
                                    }).catch(err => {
                                        ui.addNotification(null, E('p', '❌ 保存 AI 设置失败: ' + (err && err.message ? err.message : err)), 'error');
                                    });
                                }
                            }, '保存配置')
                        ])
                    ])
                ]);
            });
        }
        // Reset Chat
        function resetChat() {
            chatWindow.innerHTML = '';
            chatHistory = [];
            try {
                localStorage.removeItem('chawrt_chat_history');
            } catch (e) {}
            messages = [{ role: 'system', content: getSystemPrompt(userMode) }];
            appendGreeting(true);
        }


        // Auto-detect and sync Dark / Light theme with system & LuCI Argon theme
        function detectAndApplyTheme() {
            let isDark = false;
            if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
                isDark = true;
            }
            if (document.body.classList.contains('dark') || document.documentElement.getAttribute('data-theme') === 'dark') {
                isDark = true;
            }
            try {
                const bg = window.getComputedStyle(document.body).backgroundColor;
                if (bg) {
                    const rgb = bg.match(/\d+/g);
                    if (rgb && rgb.length >= 3) {
                        const lum = 0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2];
                        if (lum < 110) isDark = true;
                    }
                }
            } catch(e) {}

            if (isDark) {
                container.classList.add('clawwrt-dark');
            } else {
                container.classList.remove('clawwrt-dark');
            }
        }
        detectAndApplyTheme();
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', detectAndApplyTheme);
        }
        if (window.MutationObserver) {
            const obs = new MutationObserver(detectAndApplyTheme);
            obs.observe(document.body, { attributes: true, attributeFilter: ['class', 'data-theme'] });
            obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] });
        }

        // Initialize
        restoreChatHistory();
        refreshMetrics();
        window.setInterval(function() {
            if (!chatBusy)
                refreshMetrics();
        }, 15000);
        callGetAiSettings().then(cfg => {
            if (cfg) {
                if (cfg.user_mode && !userModeUserOverridden) {
                    if (cfg.user_mode !== userMode) {
                        setUserMode(cfg.user_mode, true, true);
                        if (!chatHistory || chatHistory.length === 0 || (chatHistory.length === 1 && chatHistory[0].role === 'assistant')) {
                            chatWindow.innerHTML = '';
                            chatHistory = [];
                            messages = [{ role: 'system', content: getSystemPrompt(userMode) }];
                            appendGreeting(true);
                        }
                    }
                }
                if (cfg.model) {
                    aiConfig.model = cfg.model;
                }
                if (cfg.api_url) aiConfig.apiUrl = cfg.api_url;
                updateAiStatusBadge();
            }
        });

        return container;
    },
    handleSaveApply: null,
    handleSave: null,
    handleReset: null
});
