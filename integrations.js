diaryPages.push({
  id: 'coexistence',
  title: '共存与联动',
  intro: '同时装了几套记忆插件，先决定谁把旧记录带进聊天，再决定谁接收陪伴插件的推送。两项设置彼此独立。',
  sections: [
    {
      id: 'recommendations',
      title: '推荐分工',
      body: `
        <p><strong>记忆日记负责续接对话。</strong>保留自动读取、当前交接信和本地搜索。查询扩展、候选重排和按需历史召回可以先保持关闭。只想让 TA 在重置后接着聊，安装记忆日记就够了。</p>
        <p><strong>用 <a href="https://github.com/menglimi/astrbot_plugin_memory_companion">MemoryCompanion（我会牢牢记住你）</a>整理长期记忆。</strong>打开这个插件的「记忆注入包」，关闭「启用记忆注入」，即 <code>memory_injection.enabled=false</code>。保留记录、检索指令和工具读取，避免同一件事每轮出现两次。</p>
        <p><strong>用 <a href="https://github.com/menglimi/astrbot_plugin_private_companion">Private Companion（我会永远陪着你）</a>接管私聊召回。</strong>连接成功后按话题取日记原文。若也装了 MemoryCompanion，建议让「陪伴记录签名存证」保持 <code>auto</code>，保留原来的推送去向。</p>
        <p><strong>试用 LivingMemory 时建议另开实例。</strong>它还需要配置向量模型。准备迁移旧记录时，可用 MemoryCompanion 的 LivingMemory 导入功能。几套插件各自保存数据，备份和删除也要分别处理。</p>`
    },
    {
      id: 'provider',
      title: '谁把日记带进私聊',
      body: `
        <p>陪伴插件开启自动上下文，记忆日记开启<a href="#settings/companion">外部记忆接入和让出私聊注入</a>，并保留本地搜索。双方成功连接后，记忆日记暂停私聊常规注入和按需历史召回，由陪伴插件调用 <code>read</code>。群聊、手动 <code>/注入日记</code> 和上下文哨兵仍照常运行。</p>
        <ol>
          <li>先在目标私聊正常说一句话。插件根据实际出现过的平台实例、机器人账号和用户身份定位会话，检查白名单、<a href="#binding">绑定关系</a>和当前人格。身份无法唯一确认时不返回原文。</li>
          <li>陪伴插件按话题请求历史资料。记忆日记在字数预算内返回最多 3 段验签原文，附日期和出处。检索可涉及私人随笔，这些片段会随陪伴插件的提示发给模型。</li>
          <li>陪伴小屋通过 <code>summary</code> 读取当前日记本的天数。身份或统计不可用时，先检查目标私聊和人格。</li>
        </ol>
        <aside>如果陪伴插件关了 <code>automatic_context</code>，请同时在记忆日记关闭 <code>companion_yield_inject</code>，并保留 <code>enable_auto_inject</code>。否则连接虽然成功，私聊两边都可能跳过自动读取。</aside>`
    },
    {
      id: 'writer',
      title: '陪伴记录只推给一个接收方',
      body: `
        <p>陪伴插件按能力选择接收方。每条记录只交给一个写入方（单 writer），超时或失败也不会再转交给第二家。<code>companion_write_evidence</code> 控制记忆日记是否注册 <code>write</code> 回调。</p>
        <ul>
          <li><code>auto</code> 默认值。检测到 MemoryCompanion 正在运行时，只注册读取和统计，保留旧接口推送。没有检测到时也注册写入。</li>
          <li><code>off</code> 不注册写入，仍可读取和统计。</li>
          <li><code>on</code> 强制注册写入。只要有可用的 v1 写入方，MemoryCompanion 的旧接口就收不到这批推送。需要保留旧接口时，请用 <code>auto</code>。</li>
        </ul>
        <p>准备把单用户房间里的共同经历作为写作素材时，还要允许陪伴插件作为活动来源。<a href="#external/sources">查看房间与工具的采集条件</a>。</p>`
    },
    {
      id: 'evidence',
      title: '存证副本会保存什么',
      body: `
        <p>接收写入后，角色日记、梦境和主动消息的副本按角色和日期保存在 <code>companion_evidence/</code>，保留期 90 天，插件启动时清理过期文件。来源插件仍保留原记录。签名只能核对收到的副本是否被改动，无法证明记录里的事情确实发生。</p>
        <p>这些副本不参与日记写作和召回，不出现在网页日记本，也不随单本迁移包和面板日记备份导出。私聊发 <code>/日记状态</code> 可查看未过期的存证和角色数量。整机备份需另保管完整数据目录及 <code>.diary_key</code>。<a href="#privacy">了解数据访问范围</a>。</p>`
    },
    {
      id: 'verify',
      title: '核对版本、连接和费用',
      body: `
        <p>陪伴插件从 7.0.7 起提供 <a href="https://github.com/menglimi/astrbot_plugin_private_companion/blob/main/docs/external-memory-provider.md">companion.external-memory.v1 接口</a>。7.1.6 曾有<a href="https://github.com/menglimi/astrbot_plugin_private_companion/issues/608">注册表错位问题 #608</a>，<a href="https://github.com/menglimi/astrbot_plugin_private_companion/releases/tag/v7.1.8">上游 7.1.8 发布说明</a>列出了相关修复。安装时同时核对该版本的 AstrBot 要求。</p>
        <ol>
          <li>重载后在日志查找 <code>astrbot_plugin_memory_diary.memory</code> 的注册结果。陪伴插件缺失、接口不符或注册失败时，记忆日记仍按原设置运行。</li>
          <li>私聊发 <code>/日记状态</code> 核对谁负责召回。用一件已知的旧事提问，检查日期、原文和回答是否吻合。有异常时，先核对自动上下文与人格，再<a href="#feedback">反馈版本和脱敏日志</a>。</li>
          <li>对比联动前后的模型调用次数和输入长度。日记写作、批注与陪伴插件的日程、梦境、复盘会分别产生费用。哨兵可能看不到稍后添加的文字，请给模型窗口留出余量。</li>
        </ol>
        <p>以上是配置建议。实际召回效果和权限隔离仍需用自己的插件版本、会话和模型核对。</p>`
    }
  ]
}, {
  id: 'external',
  title: '外部写入与活动素材',
  intro: '签到结果、共读进度和房间结算都能交给 TA。新凭证先把摘要送进待吸收队列，TA 写日记时再决定采用、暂缓或丢弃。',
  sections: [
    {
      id: 'sources',
      title: '选择素材来源',
      body: `
        <p>同一个 AstrBot 里的插件，在<a href="#settings/storage">跨插件活动素材来源</a>中逐项填写已启用的插件注册名。默认列表为空，自动采集和同机插件上报都关闭。独立 MCP 工具用 <code>tool:工具名</code> 单独允许。跨进程程序直接走<a href="#external/request">凭证接口</a>。</p>
        <ul>
          <li><strong>普通回复</strong>采集带消息编号、最多 800 字的短文本。若多个获准的第三方插件同时匹配，无法唯一归属时，只有开启 <code>*</code> 才会用 <code>astrbot_reply</code> 记下。</li>
          <li><strong>工具结果</strong>需要宿主支持结果回调。只采集文字或结构化结果中的 <code>summary</code>，跳过工具参数、图片和二进制内容。后台回执只记「已受理」，明确报错记「失败」。</li>
          <li><strong>房间摘要</strong>需允许 <code>astrbot_plugin_private_companion</code>，且记忆日记是<a href="#coexistence/writer">当前写入方</a>。只接收能核对私聊归属的单用户 <code>together_room</code> 共同经历。没有推送的结算仍需来源主动报告。</li>
        </ul>
        <aside><code>*</code> 会放行当前窗口已启用的第三方插件。建议先选一个需要的来源。写作时选中的摘要会送往当前会话的模型服务，来源应移除凭据和无关的私人内容。</aside>`
    },
    {
      id: 'request',
      title: '用 v2 接口提交一条活动',
      body: `
        <ol>
          <li>在 AstrBot 管理面板的 API Keys 中签发有 <code>plugin</code> 权限的密钥，放入请求头 <code>X-API-Key</code>。</li>
          <li>切到目标人格，私聊发 <code>/日记凭证 新办 bookclub</code>。凭证明文只显示一次，请妥善保存，调用时填入请求体的 <code>token</code>。已绑定 QQ 时只在原入口办理。<a href="#commands/credentials">查看凭证管理指令</a>。</li>
          <li>把下面的路径接在自己的 AstrBot 服务地址后。示例中的尖括号内容都要替换，只在受信任的程序里加载密钥，勿放进公开网页、日志或代码仓库。</li>
        </ol>
        <pre><code>POST /api/v1/plugins/extensions/astrbot_plugin_memory_diary/material
X-API-Key: &lt;面板 API 密钥&gt;
Content-Type: application/json</code></pre>
        <p>这条示例报告一次已经结束的共读。只提交普通素材时，删掉整个 <code>activity</code> 对象和前面的逗号即可。</p>
        <pre><code>{
  "token": "&lt;插件写入凭证&gt;",
  "source": "bookclub",
  "ext_id": "reading-42.finished",
  "text": "这次一起读完了第三章，约好下次从第四章开始。",
  "activity": {
    "participants": "together",
    "outcome": "completed",
    "occurred_at": "2026-12-08T20:15:00+08:00"
  }
}</code></pre>
        <p>v2 描述的是素材接口版本，路径里的 <code>/api/v1/</code> 是 AstrBot 的接口前缀。保留这个前缀。</p>`
    },
    {
      id: 'fields',
      title: '请求字段与限制',
      body: `
        <ul>
          <li><code>token</code> 对应日记本、来源和场景，默认私聊。新凭证绑定办理时的人格，已有凭证仍指向原本。请求里不用写 QQ 号、群号或目标日期。</li>
          <li><code>source</code> 必须与办证时一致。限 1 至 32 位小写英文字母、数字、下划线或连字符。多个来源分别办证，按来源独立管理。</li>
          <li><code>ext_id</code> 由来源生成，用于识别重试。普通素材限 1 至 64 个无空格的可打印 ASCII 字符，带 <code>activity</code> 的活动可用 1 至 160 个。</li>
          <li><code>text</code> 必须是非空文字。UTF-8 编码最多 8 KB，单条含活动说明在内还须通过 2,600 token 的估算上限。</li>
        </ul>
        <h3>可选的 activity 只接受三个字段</h3>
        <p><code>participants</code> 可填 <code>user</code>、<code>assistant</code>、<code>together</code> 或 <code>unknown</code>，分别代表用户、TA、共同参与或未确认。默认未确认。</p>
        <p><code>outcome</code> 默认 <code>reported</code>，表示只收到来源报告。也可以填 <code>requested</code>、<code>accepted</code>、<code>completed</code>、<code>failed</code> 或 <code>cancelled</code>。只收到受理回执就填 <code>accepted</code>，等确实完成再报告结果。</p>
        <p><code>occurred_at</code> 使用带时区的 ISO 8601 时间，省略时记接收时刻。活动时间用于核对事件经过，不指定日记归档日期。</p>`
    },
    {
      id: 'receipt',
      title: '读回执，核对日记去向',
      body: `
        <p>首次成功入队时会收到类似下面的结果。保存服务端返回的 <code>id</code> 和本地的 <code>ext_id</code>。<strong>收到 queued=true 只代表还在队列里。</strong></p>
        <pre><code>{
  "ok": true,
  "queued": true,
  "status": "pending",
  "id": "&lt;素材编号&gt;",
  "replayed": false
}</code></pre>
        <p>回到同一人格和场景，发 <code>/日记</code> 触发写作。即使没有新对话，活动也能成为素材。在网页日记本的<a href="#reader/timeline">更多 → 待吸收素材</a>里核对来源、结果和去向。</p>
        <ul>
          <li><code>pending</code> 等待处理。缺少有效决定的条目保留原状态。</li>
          <li><code>deferred</code> 暂缓。之后的写作仍可取用，管理员也可点重试。</li>
          <li><code>absorbed</code> 已采用。保留素材原文、来源和吸收去向，可回到对应日期核对。</li>
          <li><code>discarded</code> 已丢弃。TA 要给出明确理由，管理员也可手动丢弃。即使本轮没写日记，有效的暂缓和丢弃决定仍能生效。</li>
          <li><code>expired</code> 已过期。等待和暂缓的素材从提交起默认保留 30 天。下次写作选取素材时才会检查过期状态并清除过期正文，保留去重和审计信息。若一直没有再次选取，正文可能保留更久。保留天数设为 0 可关闭自动过期。</li>
        </ul>
        <p>同一本日记最多积压 100 条等待或暂缓素材。每次写作最多取 8 条，合计约 2,000 token。超过普通批次预算且通过单条上限的素材会单独成批。</p>`
    },
    {
      id: 'reporter',
      title: '同机插件怎样延迟上报',
      body: `
        <p>房间、游戏或后台任务可能在用户离开后才结算。先在来源插件的异步处理函数里，用发起活动的真实用户事件绑定上报方法。把 <code>report</code> 随本局活动保存在进程内。</p>
        <pre><code>star = self.context.get_registered_star("astrbot_plugin_memory_diary")
diary = getattr(star, "star_cls", None)
bind = getattr(diary, "bind_activity_reporter", None)
report = await bind(event, plugin=self) if bind else None</code></pre>
        <p>收到实际结算后再调用。没有取得方法，或回执中 <code>ok</code> 为假时，先核对来源授权和原会话。</p>
        <pre><code>if report:
    receipt = await report(
        "reading-42.finished",
        "这次一起读完了第三章，约好下次从第四章开始。",
        participants="together",
        outcome="completed",
    )</code></pre>
        <p>上报按发起时的用户、人格和私聊或具体群归档。切换人格不会改变归属。插件会复查绑定关系、来源授权和原窗口的插件启用状态。重载后要用新的用户事件重新绑定，跨进程请用凭证接口。</p>
        <p>来源接管本轮上报后，插件会跳过同来源的普通回复和工具回显。陪伴房间同一轮的待处理摘要可被较新的报告更新，已写入的原文和来源保持不变。写作期间选中的摘要发生变化时，按提示重试。</p>`
    },
    {
      id: 'retry',
      title: '重试时怎样避免重复',
      body: `
        <p>同一来源、同一本日记重试同一条素材时，保留原 <code>ext_id</code> 和请求内容。活动还要保持原场景。受理和结算可分别用 <code>reading-42.accepted</code> 与 <code>reading-42.finished</code>，下一次共读换新编号。</p>
        <p><code>replayed=true</code> 表示已识别这次重复投递。只有等待和暂缓状态仍返回 <code>queued=true</code>。已吸收、丢弃、过期或命中删除记录时返回 <code>queued=false</code>，此时无需再发。</p>
        <h3>按响应中的 code 处理失败</h3>
        <ul>
          <li><strong>400</strong> · <code>BAD_REQUEST</code>。检查 JSON、编号长度、活动枚举和时间的时区。</li>
          <li><strong>401 或 403</strong> · 核对面板密钥权限、插件凭证是否有效、来源是否匹配及主人是否在白名单内。移出白名单会暂停凭证访问，重新放行原主人后未吊销的凭证仍可用。需要永久停用时，由原主人私聊吊销。</li>
          <li><strong>413</strong> · <code>PAYLOAD_TOO_LARGE</code>。缩短摘要，或拆成有独立意义的几条，各用不同编号。</li>
          <li><strong>429</strong> · <code>RATE_LIMITED</code> 表示每个凭证 60 秒内最多 20 次，请稍后重试。<code>QUEUE_FULL</code> 表示队列已满，先处理存量。</li>
          <li><strong>500</strong> · <code>WRITE_FAILED</code>。请管理员检查验签、磁盘和写入权限，处理后用原编号重试。网络超时也沿用原编号。</li>
        </ul>`
    },
    {
      id: 'legacy',
      title: '旧版直写接口的边界',
      body: `
        <p>仅保留给旧版签发且同时缺少 <code>api_version</code> 和 <code>legacy_direct</code> 字段的凭证。新凭证调用 <code>POST /api/v1/plugins/extensions/astrbot_plugin_memory_diary/note</code> 会收到 <code>403 LEGACY_DIRECT_FORBIDDEN</code>，请把程序改到 <code>/material</code>。</p>
        <p>旧请求另需 <code>day</code>，格式为 <code>YYYYMMDD</code> 或 <code>YYYY-MM-DD</code>，不能写未来日期。旧接口在指定日期追加带来源的段落，首次成功返回 <code>appended=true</code>。重复投递返回 <code>appended=false</code> 和 <code>replayed=true</code>，同样按成功处理。</p>
        <p>旧直写去重记录有容量上限。删除后用于阻止旧段落再次写入的记录也不会随单本迁移包或面板备份带走。调用方请保留已确认的事件编号，换机后避免重放整批历史。<a href="#privacy">查看备份与隐私说明</a>。</p>`
    }
  ]
});
