/* Where each project stands, for the development page. Only facts and dates already shown
   on the record and data pages (submission and deposit dates); portal-only dates are not
   published. leaf = [research area, output index] in research.js and st its status there;
   rec = the row id on record.html. tools/check_pages.py fails when any of them disagree.
   Step state: done, now (where the project stands) or next. Names: ko, en, ja, zh.
   DATA is plain JSON so tools/publish_public.py can write the same rows into the page. */
(function(){
const DATA=
{
  "steps": {
    "screen": ["초기 검토 중", "In screening", "初期確認中", "初步筛查中"],
    "check": ["초기 검수 중", "Initial checks", "初期検査中", "初始检查中"],
    "editor": ["편집 검토 중", "With editor", "編集者確認中", "编辑审阅中"],
    "prereg": ["사전등록", "Pre-registered", "事前登録", "预注册"],
    "line": ["라인 실측", "Line measurement", "ライン実測", "产线实测"],
    "data": ["데이터 공개", "Data released", "データ公開", "数据公开"],
    "sub": ["투고", "Submitted", "投稿", "投稿"],
    "review": ["심사 중", "In review", "査読中", "审稿中"],
    "received": ["접수 완료", "Received", "受付", "已受理"],
    "revise": ["수정 중", "Revising", "修正中", "修改中"],
    "resub": ["재투고", "Resubmitted", "再投稿", "重新投稿"],
    "accept": ["게재 확정", "Accepted", "掲載決定", "录用"],
    "publish": ["게재", "Published", "掲載", "已发表"],
    "prepare": ["투고 준비", "Preparing submission", "投稿準備", "准备投稿"],
    "design": ["설계", "Design", "設計", "设计"],
    "measure": ["실측", "Measurement", "実測", "实测"],
    "dev": ["진행 중", "In progress", "進行中", "进行中"],
    "run": ["운영 중", "In use", "運用中", "运行中"],
    "sched": ["일정 확정", "Dates confirmed", "日程確定", "日期已定"],
    "assess": ["검토 중", "Under consideration", "検討中", "评估中"],
    "planned": ["예정", "Planned", "予定", "计划中"],
    "held": ["교육 실시", "Course held", "研修実施", "已开课"],
    "award": ["수상", "Award", "受賞", "获奖"],
    "bronze": ["전국 본선 동상", "National final bronze", "全国本選銅賞", "全国决赛铜奖"],
    "concluded": ["대회 종료", "Competition concluded", "大会終了", "比赛结束"]
  },
  "projects": [
    {"leaf": ["B", 0], "st": "sub", "rec": "inline", "name": ["인라인 검사 엔진", "Inline inspection engine", "インライン検査エンジン", "在线检测引擎"],
     "steps": [["line", "2026-10-15", "done"], ["data", "2026-10-15", "done"], ["sub", "2026-10-15", "done"], ["review", "", "done"], ["revise", "", "done"], ["resub", "2026-12-19", "now"]]},
    {"leaf": ["B", 1], "st": "rev", "rec": "repeat", "name": ["반복 검사 정밀도", "Repeat-inspection precision", "繰り返し検査の精度", "重复检测精度"],
     "steps": [["data", "2026-10-11", "done"], ["sub", "2026-10-25", "done"], ["screen", "", "done"], ["review", "", "now"]]},
    {"leaf": ["B", 2], "st": "rev", "rec": "ladder", "name": ["래더 적합성 검사", "Ladder conformance checking", "ラダー適合性検査", "梯形图符合性检查"],
     "steps": [["prereg", "", "done"], ["line", "2026-10-17", "done"], ["data", "2026-10-17", "done"], ["sub", "2026-10-26", "done"], ["resub", "2026-11-02", "done"], ["received", "", "done"], ["review", "", "now"]]},
    {"leaf": ["A", 5], "st": "assess", "name": ["조선·해양 분야 · 설계 및 내부 개발 프로세스에 AI 도입", "Shipbuilding and marine engineering · AI for design and internal development", "造船・海洋分野の設計と社内開発プロセスへのAI導入", "造船与海洋工程 · 在设计与内部开发流程中引入AI"],
     "steps": [["assess", "", "now"]]},
    {"leaf": ["A", 0], "st": "pub", "rec": "maia-index", "name": ["MAIA 적용성 지수", "MAIA applicability index", "MAIA適用性指数", "MAIA适用性指数"],
     "steps": [["sub", "2026-09-19", "done"], ["revise", "", "done"], ["resub", "2026-11-15", "done"], ["review", "", "done"], ["accept", "2026-12-07", "done"], ["publish", "2026-12-14", "now"]]},
    {"leaf": ["A", 1], "st": "rev", "rec": "hari", "name": ["비보상 관문 계약", "Non-compensatory gate contract", "非補償ゲート契約", "非补偿门控契约"],
     "steps": [["sub", "2026-11-12", "done"], ["screen", "", "done"], ["review", "", "now"]]},
    {"leaf": ["A", 3], "st": "editor", "rec": "maia2", "name": ["증거 결속 개발 계약 (MAIA 2.0)", "Evidence-bound development contract (MAIA 2.0)", "証拠結束型の開発契約（MAIA 2.0）", "证据绑定的开发契约（MAIA 2.0）"],
     "steps": [["prepare", "", "done"], ["sub", "2026-12-14", "done"], ["editor", "", "now"]]},
    {"leaf": ["A", 4], "st": "sub", "rec": "maia3", "name": ["MAIA 3.0 · 투고 전 기록과 심사 의견 92건 대조", "MAIA 3.0 · Tracing 92 review comments to pre-submission records", "MAIA 3.0・投稿前の記録と査読意見92件の照合", "MAIA 3.0 · 对照投稿前记录与92条评审意见"],
     "steps": [["prepare", "", "done"], ["sub", "2026-12-19", "now"]]},
    {"leaf": ["C", 0], "st": "editor", "rec": "energy", "name": ["마이크로그리드 계층형 에너지 관리", "Microgrid energy management", "マイクログリッドの階層型エネルギー管理", "微电网分层能量管理"],
     "steps": [["sub", "2026-11-11", "done"], ["received", "", "done"], ["editor", "", "now"]]},
    {"leaf": ["B", 4], "st": "sub", "rec": "sttt", "name": ["래더 로그 모호성·관측 선택", "Ladder-log ambiguity and observation selection", "ラダーログの曖昧性・観測選択", "梯形图日志歧义与观测选择"],
     "steps": [["sub", "2026-10-24", "done"], ["received", "", "now"]]},
    {"leaf": ["B", 5], "st": "sub", "rec": "cellcontract", "name": ["로봇–PLC 통합 로직 계약 판정기", "Contract oracle for robot–PLC integration logic", "ロボット–PLC統合ロジックの契約判定器", "机器人–PLC集成逻辑契约判定器"],
     "steps": [["sub", "2026-11-06", "done"], ["received", "", "now"]]},
    {"leaf": ["B", 6], "st": "dev", "name": ["작업자 스마트안경 · 공정 상태·검사 근거 표시", "Operator smart glasses · process state and inspection evidence", "作業者スマートグラス・工程状態と検査根拠の表示", "作业员智能眼镜 · 工序状态与检测依据显示"],
     "steps": [["dev", "", "now"]]},
    {"leaf": ["D", 0], "st": "dev", "name": ["공정 이벤트 동기 전력 분해", "Power split by process event", "工程イベント同期の電力分解", "工序事件同步的电力分解"],
     "steps": [["design", "", "now"], ["measure", "", "next"]]},
    {"leaf": ["C", 1], "st": "dev", "name": ["PV·ESS·라인 부하 트윈", "PV · storage · line-load twin", "PV・ESS・ライン負荷ツイン", "PV·ESS·产线负荷孪生"],
     "steps": [["dev", "", "now"]]},
    {"leaf": ["C", 2], "st": "dev", "name": ["엣지 AI 부하 전력 계측", "Edge-AI load power measurement", "エッジAI負荷の電力計測", "边缘AI负荷电力测量"],
     "steps": [["dev", "", "now"]]},
    {"leaf": ["C", 3], "st": "rev", "rec": "dc800v", "name": ["800 V 직류 배전 단락전류 계산 검증", "Short-circuit calculation check for 800 V DC distribution", "800 V直流配電の短絡電流計算の検証", "800 V直流配电短路电流计算验证"],
     "steps": [["design", "", "done"], ["sub", "2026-12-06", "done"], ["review", "", "now"], ["measure", "", "next"]]},
    {"leaf": ["C", 6], "st": "rev", "rec": "reactor", "name": ["전력계통 안정화 설비 대수 타당성 분석 · 전압표 기반", "Grid-stabilisation equipment sizing · voltage-table analysis", "電力系統安定化設備の台数妥当性分析・電圧表ベース", "电网稳定设备台数可行性分析 · 基于电压表"],
     "steps": [["dev", "", "done"], ["sub", "2026-12-06", "done"], ["review", "", "now"]]},
    {"leaf": ["C", 7], "st": "rev", "rec": "reactor-size", "name": ["분로리액터 1대 정지 시 최소 추가 용량", "Minimum additional capacity with one shunt reactor out", "分路リアクトル1台停止時の最小追加容量", "单台并联电抗器停运时的最小新增容量"],
     "steps": [["prepare", "", "done"], ["sub", "2026-12-14", "done"], ["review", "", "now"]]},
    {"leaf": ["C", 4], "st": "dev", "name": ["실계통 데이터 기반 배전망 동적특성 해석", "Distribution-grid dynamics from field data", "実系統データに基づく配電網の動特性解析", "基于实际电网数据的配电网动态特性分析"],
     "steps": [["design", "", "now"]]},
    {"leaf": ["C", 5], "st": "dev", "name": ["분산자원 배전망 운전가능영역", "Operating envelope of a distribution grid", "分散電源を含む配電網の運転可能領域", "含分布式资源配电网的运行可行域"],
     "steps": [["design", "", "now"]]},
    {"leaf": ["B", 3], "st": "run", "name": ["코인셀 시험 라인", "Coin-cell test line", "コインセル試験ライン", "纽扣电池试验线"],
     "steps": [["run", "", "now"]]},
    {"leaf": ["E", 0], "st": "run", "name": ["PLC·비전·데이터 실습", "PLC, vision and data practice", "PLC・ビジョン・データ実習", "PLC、视觉与数据实训"],
     "steps": [["run", "", "now"]]},
    {"leaf": ["E", 2], "st": "sched", "name": ["중진공 PLC 연수", "KOSME PLC training", "KOSME PLC研修", "KOSME PLC培训"],
     "steps": [["held", "2026-11-19", "done"], ["sched", "", "now"]]},
    {"leaf": ["E", 6], "st": "planned", "name": ["현대자동차 사외강의", "Hyundai guest lecture", "現代自動車での講義", "现代汽车外聘讲座"],
     "steps": [["planned", "", "now"]]},
    {"leaf": ["E", 3], "st": "win", "name": ["캡스톤 전국 본선 동상", "National capstone bronze", "キャップストーン全国本選銅賞", "毕业设计全国决赛铜奖"],
     "steps": [["award", "2026-10-27", "done"], ["bronze", "2026-12-11", "done"], ["concluded", "", "now"]]},
    {"leaf": ["E", 5], "st": "win", "name": ["MECA KOREA CUP 미쓰비시전기 최우수상", "MECA KOREA CUP Mitsubishi Electric top award", "MECA KOREA CUP 三菱電機 最優秀賞", "MECA KOREA CUP 三菱电机 最优秀奖"],
     "steps": [["award", "2026-08-06", "now"]]},
    {"leaf": ["E", 4], "st": "win", "name": ["교내 융합프로젝트 경진대회 은상", "In-school project competition silver award", "学内融合プロジェクト競技大会 銀賞", "校内融合项目竞赛 银奖"],
     "steps": [["award", "2026-11-08", "now"]]}
  ]
}
;
function freeze(x){Object.values(x).forEach(v=>{if(v&&typeof v==='object')freeze(v)});return Object.freeze(x)}
window.PROGRESS=freeze({asof:'2026-12-19',steps:DATA.steps,projects:DATA.projects});
})();
