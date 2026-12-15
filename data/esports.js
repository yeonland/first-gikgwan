// e스포츠 (오버워치 OWCS Korea) 데이터. 앱은 e스포츠를 고른 사람에게만 이 파일을 불러온다. 모양은 data/baseball.js 와 같다.
// 2026 OWCS Korea 스테이지 3: 9팀 모두 홍대 WDG 스튜디오에서 경기 (Liquipedia·대회 공식 규정 2026.10.17 확인). 홈·원정이 없어서 sides로 "팀 1·팀 2"라고 부름
(window.SPORT_DATA=window.SPORT_DATA||{}).esports=(()=>{

// [이름, 줄임, 메인, 경기장, 서브] — Liquipedia 참가팀 (2026.10.17 확인)
// 색: T1·Team Falcons는 팀 로고 색, 나머지는 임시 색 (공식 색 확인 필요)
const WDG='WDG 스튜디오 홍대';
const teams=[
 ["T1","T1","#E2012D",WDG,"#000000"],
 ["ZETA DIVISION","ZETA","#1A1A1A",WDG,"#E6E6E6"],
 ["Crazy Raccoon","CR","#C8102E",WDG,"#1A1A1A"],
 ["Team Falcons","Falcons","#00A651",WDG,"#1A1A1A"],
 ["O2 Blast","O2 Blast","#1E64C8",WDG,"#9AC4F8"],
 ["Cheeseburger","Cheeseburger","#F2B705",WDG,"#7A3E12"],
 ["Poker Face","Poker Face","#6B2FA0",WDG,"#D9C3F0"],
 ["SEIJI ESPORTS","SEIJI","#0F6E6E",WDG,"#9ED9D9"],
 ["ZANSIDE Gaming","ZANSIDE","#D9531E",WDG,"#1A1A1A"]
];
// 홈·원정 대신 쓰는 말 (일정표에 먼저 적힌 팀이 팀 1)
const sides=['팀 1','팀 2'];

const ONLINE='온라인',BEXCO='부산 벡스코 오디토리움';
const parkShort={[WDG]:'홍대',[ONLINE]:'온라인',[BEXCO]:'벡스코'};

// 예매: 티켓링크 e스포츠에서 주마다 판매 (티켓링크·SOOP 공지, 2026.10.14 확인)
const TL='https://www.ticketlink.co.kr';
const book=Object.fromEntries(teams.map(t=>[t[1],['티켓링크',TL,'주마다 판매']]));
const bookNote='OWCS Korea 경기';
const bookFine='OWCS Korea 관람권은 티켓링크 e스포츠에서 주마다 팔아요(티켓링크·SOOP 공지, 2026.10.14 확인). 9팀 모두 홍대 WDG 스튜디오에서 경기해요.';

// 홈 "이번 주 일정"용 [날짜, 시간, 팀 1, 팀 2, 경기장, 참고]. 한국 시간. 정규 리그는 Liquipedia(2026.10.17), 최종 진출전 결과·지역 플레이오프는 OWCS 공식 일정(owtics.gg, UTC+9로 바꿈, 2026.11.03 확인)
// 정규 리그 1~4위(ZETA·CR·T1·Cheeseburger)는 시드 결정전, 5~8위(Falcons·SEIJI·ZANSIDE·O2 Blast)는 최종 진출전, 9위 Poker Face는 탈락
// 최종 진출전: Falcons 3-0 SEIJI로 지역 플레이오프 진출, ZANSIDE 3-1 O2 Blast(O2 Blast 탈락), 11.01 ZANSIDE 3-2 SEIJI(SEIJI 탈락)
// 시드 결정전 성적: ZETA 3-0, CR 2-1, T1 1-2, Cheeseburger 0-3. 지역 플레이오프 대진은 owtics.gg 대진표(2026.11.03 확인) 그대로. 표의 시드 번호(T1 4번, Cheeseburger 3번)가 성적 순서와 달라 시드 번호는 안 씀
// 지역 플레이오프 결과와 그랜드 파이널 온라인 스테이지는 owtics.gg (UTC+9로 바꿈, 2026.11.10 확인). A조 The Gatos Guapos 3경기는 11.10에 상대가 정해져 넣음. 메인 스테이지 토·일 시각은 owtics.gg에 시간대 표기 없이 나오고 공식 사이트(owcsasia.com)는 확정 후 공개라고 해서 안 넣음. owtics.gg는 ZANSIDE를 RØDE ZANSIDE GAMING으로 적음
const LCQ='최종 진출전',SD='시드 결정전',PO='지역 플레이오프',GF='OWCS 아시아 그랜드 파이널 온라인 스테이지',MS='OWCS 아시아 그랜드 파이널 메인 스테이지';
const games=[
 ['2026-10-02','17:15','Cheeseburger','Poker Face',WDG,'정규 리그'],['2026-10-02','18:45','Falcons','ZETA',WDG,'정규 리그'],['2026-10-02','20:30','SEIJI','T1',WDG,'정규 리그'],
 ['2026-10-03','15:15','Cheeseburger','ZANSIDE',WDG,'정규 리그'],['2026-10-03','16:35','T1','ZETA',WDG,'정규 리그'],['2026-10-03','18:35','CR','O2 Blast',WDG,'정규 리그'],
 ['2026-10-04','15:15','O2 Blast','SEIJI',WDG,'정규 리그'],['2026-10-04','17:05','CR','ZANSIDE',WDG,'정규 리그'],['2026-10-04','19:05','Falcons','Poker Face',WDG,'정규 리그'],
 ['2026-10-09','17:20','Falcons','O2 Blast',WDG,'정규 리그'],['2026-10-09','18:35','Poker Face','T1',WDG,'정규 리그'],['2026-10-09','20:05','SEIJI','ZETA',WDG,'정규 리그'],
 ['2026-10-10','15:15','SEIJI','ZANSIDE',WDG,'정규 리그'],['2026-10-10','17:15','CR','T1',WDG,'정규 리그'],['2026-10-10','19:10','Cheeseburger','Falcons',WDG,'정규 리그'],
 ['2026-10-11','15:15','O2 Blast','ZANSIDE',WDG,'정규 리그'],['2026-10-11','17:40','Cheeseburger','CR',WDG,'정규 리그'],['2026-10-11','19:40','Poker Face','ZETA',WDG,'정규 리그'],
 ['2026-10-16','17:15','Falcons','SEIJI',WDG,'정규 리그'],['2026-10-16','18:45','Cheeseburger','T1',WDG,'정규 리그'],['2026-10-16','20:15','O2 Blast','ZETA',WDG,'정규 리그'],
 ['2026-10-17','15:00','O2 Blast','Poker Face',WDG,'정규 리그'],['2026-10-17','16:30','CR','Falcons',WDG,'정규 리그'],['2026-10-17','18:00','T1','ZANSIDE',WDG,'정규 리그'],
 ['2026-10-18','15:00','Cheeseburger','SEIJI',WDG,'정규 리그'],['2026-10-18','16:30','CR','Poker Face',WDG,'정규 리그'],['2026-10-18','18:00','ZANSIDE','ZETA',WDG,'정규 리그'],
 ['2026-10-23','17:00','Cheeseburger','O2 Blast',WDG,'정규 리그'],['2026-10-23','18:30','Falcons','ZANSIDE',WDG,'정규 리그'],['2026-10-23','20:00','CR','SEIJI',WDG,'정규 리그'],
 ['2026-10-24','15:00','Cheeseburger','ZETA',WDG,'정규 리그'],['2026-10-24','16:30','Falcons','T1',WDG,'정규 리그'],['2026-10-24','18:00','Poker Face','SEIJI',WDG,'정규 리그'],
 ['2026-10-25','15:00','Poker Face','ZANSIDE',WDG,'정규 리그'],['2026-10-25','16:30','O2 Blast','T1',WDG,'정규 리그'],['2026-10-25','18:00','ZETA','CR',WDG,'정규 리그'],
 ['2026-10-30','17:00','Falcons','SEIJI',WDG,LCQ+' 승자조 결승 · Falcons 3-0 승, 지역 플레이오프 진출'],['2026-10-30','18:30','ZETA','Cheeseburger',WDG,SD],['2026-10-30','20:00','CR','T1',WDG,SD],
 ['2026-10-31','15:00','ZANSIDE','O2 Blast',WDG,LCQ+' 패자조 준결승 · ZANSIDE 3-1 승, O2 Blast 탈락'],['2026-10-31','16:30','ZETA','T1',WDG,SD],['2026-10-31','18:00','CR','Cheeseburger',WDG,SD],
 ['2026-11-01','15:00','SEIJI','ZANSIDE',WDG,LCQ+' 패자조 결승 · ZANSIDE 3-2 승, 지역 플레이오프 진출, SEIJI 탈락'],['2026-11-01','17:30','ZETA','CR',WDG,SD],['2026-11-01','19:00','T1','Cheeseburger',WDG,SD+' · 시드 결정전 ZETA 3승, CR 2승, T1 1승, Cheeseburger 0승'],
 ['2026-11-06','17:00','T1','ZANSIDE',WDG,PO+' 1라운드 1경기 · T1 4-1 승, ZANSIDE 탈락'],['2026-11-06','19:00','Cheeseburger','Falcons',WDG,PO+' 1라운드 2경기 · Falcons 4-0 승, Cheeseburger 탈락'],
 ['2026-11-07','15:00','ZETA','Falcons',WDG,PO+' 준결승 · ZETA 4-1 승'],['2026-11-07','17:00','CR','T1',WDG,PO+' 준결승 · T1 4-3 승'],
 ['2026-11-08','15:00','Falcons','CR',WDG,PO+' 3·4위전 · CR 4-1 승'],['2026-11-08','17:00','ZETA','T1',WDG,PO+' 결승 · T1 4-1 승, 우승'],
 // 11.11·12 결과는 owtics.gg (2026.11.13 확인). 11.12 네 경기와 11.11 T1 경기는 점수가 나와 있고, 11.11 나머지 세 경기는 조 순위표(두 경기 세트 6-0)로 3-0 승을 확인
 ['2026-11-11','17:00','T1','The Gatos Guapos',ONLINE,GF+' · A조 · T1 3-0 승'],['2026-11-11','18:45','ZETA','ENTER FORCE.36',ONLINE,GF+' · B조 · ZETA 3-0 승'],['2026-11-11','20:30','Falcons','MURASH',ONLINE,GF+' · A조 · Falcons 3-0 승'],['2026-11-11','22:15','CR','VARREL',ONLINE,GF+' · B조 · CR 3-0 승'],
 ['2026-11-12','17:00','Falcons','The Gatos Guapos',ONLINE,GF+' · A조 · Falcons 3-1 승'],['2026-11-12','18:45','CR','ENTER FORCE.36',ONLINE,GF+' · B조 · CR 3-0 승'],['2026-11-12','20:30','T1','MURASH',ONLINE,GF+' · A조 · T1 3-0 승'],['2026-11-12','22:15','ZETA','VARREL',ONLINE,GF+' · B조 · ZETA 3-0 승'],
 // 11.13 결과와 조 순위(A조 Falcons·T1·The Gatos Guapos, B조 ZETA·CR·VARREL 진출, MURASH·ENTER FORCE.36 탈락)는 owtics.gg (2026.11.17 확인). 진출 6팀은 owcsasia.com과 일치
 ['2026-11-13','17:00','MURASH','The Gatos Guapos',ONLINE,GF+' · A조 · The Gatos Guapos 3-0 승'],['2026-11-13','18:45','VARREL','ENTER FORCE.36',ONLINE,GF+' · B조 · VARREL 3-1 승'],['2026-11-13','20:30','T1','Falcons',ONLINE,GF+' · A조 · Falcons 3-2 승, A조 1위 (T1 2위)'],['2026-11-13','22:15','ZETA','CR',ONLINE,GF+' · B조 · ZETA 3-0 승, B조 1위 (CR 2위)'],
 // 메인 스테이지 11.20 대진은 owtics.gg (2026.11.17 확인). 시각은 owtics.gg 표기(7·9·11시)를 UTC+9로 바꿈. 첫 경기 16:00은 owcsasia.com과 일치. 11.21·22는 대진이 정해지지 않아 안 넣음
 // 11.20~22 결과는 디지털데일리·보드나라·위키트리·인벤·ZDNet 보도 (2026.11.24 확인). 11.21·22 경기 시각은 기사에서 못 찾아 null. 11.21 5·6위전(VARREL vs The Gatos Guapos)은 점수를 못 찾아 안 넣음
 ['2026-11-20','16:00','The Gatos Guapos','CR',BEXCO,MS+' 1라운드 · CR 3-0 승'],['2026-11-20','18:00','T1','VARREL',BEXCO,MS+' 1라운드 · T1 3-0 승'],['2026-11-20','20:00','Falcons','ZETA',BEXCO,MS+' 시드 결정전 · ZETA 3-1 승'],
 ['2026-11-21',null,'ZETA','T1',BEXCO,MS+' 준결승 · T1 3-1 승'],['2026-11-21',null,'Falcons','CR',BEXCO,MS+' 준결승 · CR 3-0 승'],
 ['2026-11-22',null,'ZETA','Falcons',BEXCO,MS+' 3·4위전 · ZETA 4-2 승'],['2026-11-22',null,'T1','CR',BEXCO,MS+' 결승 · T1 4-1 승, 우승']
];
const md=iso=>iso.slice(5).replace('-','.');

// 홈 티켓: 오늘 이후 내 팀의 첫 경기. 남은 경기가 없으면 월드 파이널 대진 발표 전, 탈락한 팀은 시즌 종료
// 월드 파이널 시드(T1 1번, CR 2번, ZETA 3번)와 12.02~06 광저우 개최는 경향게임스·ZDNet·인벤 보도 (2026.11.24 확인)
const out={'Poker Face':'정규 리그 9위 (탈락)','O2 Blast':'최종 진출전 패자조 준결승 패배 (탈락)','SEIJI':'최종 진출전 패자조 결승 패배 (탈락)','ZANSIDE':'지역 플레이오프 1라운드 패배 (탈락)','Cheeseburger':'지역 플레이오프 1라운드 패배 (탈락)','Falcons':'아시아 그랜드 파이널 4위 (월드 파이널 진출 못 함)'};
// 월드 파이널 결과(T1 4-3 ZETA 우승)는 esports.gg·Strafe·Liquipedia (2026.12.07 확인). 12.05 뒤 3팀이 남았고 결승이 T1 vs ZETA라 CR은 3위
const seed={'T1':'월드 파이널 우승 (결승 4-3 ZETA)','CR':'월드 파이널 3위','ZETA':'월드 파이널 준우승 (결승 3-4 T1)'};
function nextGame(t){
  const d=new Date(),today=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const mine=games.filter(x=>x[2]===t[1]||x[3]===t[1]),left=mine.filter(x=>x[0]>=today),g=left[0];
  if(!g&&out[t[1]])return {round:'OWCS Korea 스테이지 3',home:t[0],away:'시즌 종료',date:null,time:null,park:WDG,
    rows:[['순위',out[t[1]]],['참고','다음 스테이지 일정 발표 전']]};
  if(!g)return {round:'OWCS 월드 파이널',home:t[0],away:'시즌 종료',date:null,time:null,park:null,
    rows:[['순위',seed[t[1]]||'아시아 그랜드 파이널 진출'],['일정','12.02 ~ 06 중국 광저우, 끝남'],['참고','다음 시즌 일정 발표 전']]};
  const name=k=>(teams.find(x=>x[1]===k)||[k])[0];
  return {round:g[5].split(' · ')[0],home:name(g[2]),away:name(g[3]),date:g[0],time:g[1],park:g[4],
    rows:g[4]===BEXCO?[['장소',g[4]],['예매','티켓링크'],['참고','11.21·22 대진은 이 경기 결과에 따라 정해져요']]
      :[['장소',g[4]],['예매','온라인 경기라 표가 없어요. SOOP owesports 채널 중계'],['참고','메인 스테이지 11.20~22 부산 벡스코 오디토리움']]};
}
const nextNote='12.15 기준 · 2026 OWCS 끝남';

// 그랜드 파이널 결과와 월드 파이널 시드·일정은 경향게임스·ZDNet·인벤·보드나라 보도 (2026.11.24 확인). 월드 파이널 경기 순서와 시각은 기사에서 못 찾음
// 결승 결과는 esports.gg·Strafe·Liquipedia·players.com.ua 보도 (2026.12.07 확인). 결승 시각은 못 찾음
// 2027 시즌 틀은 esports.gg·owtv.gg 보도 (2026.12.14 확인). 2월 아시아 개막은 루리웹(인벤 인용)·블리자드 포럼 글 (2026.12.15 확인). 정확한 날짜와 장소는 발표 전
const bookNow={note:'12.15 기준',date:'2026-12-06',title:'OWCS 월드 파이널 · T1 우승',
  rows:[['결승','12.06(일) 중국 광저우 · T1 4-3 ZETA. T1의 첫 세계 대회 우승이에요'],
    ['순위','1위 T1, 2위 ZETA, 3위 CR. 마지막 3팀이 모두 아시아 대표였어요'],
    ['아시아 대표','T1(1번 시드), CR(2번 시드), ZETA(3번 시드), VARREL(4번 시드)'],
    ['아시아 결승','11.22 부산 벡스코 · T1 4-1 CR, T1 우승. 3·4위전은 ZETA 4-2 Falcons'],
    ['2027 시즌','스테이지 3개와 중간 세계 대회, 월드 파이널로 열려요. 2월에 아시아에서 부트캠프(시즌 전 합동 훈련)와 챔피언스 클래시(국제 대회)로 시작해요. 정확한 날짜와 장소는 발표 전이에요']],
  fine:'2026 OWCS 시즌은 끝났어요. 다음 시즌 일정은 OWCS 공식 발표를 확인하세요.'};

// 룰 카드. book: [조항, 무엇에 관한 조항]. 조항 번호는 OWCS 아시아 2026 스테이지 3 공식 규정(WDG, 2026.9.4 개정, 영문)과 대조한 것만
const ruleCats=['기본','경기 진행','맵','영웅','경기장에서'];
const rules=[
 {id:'roles',name:'5대5와 역할',cats:['기본'],
  easy:'한 팀 5명이 탱커 1명, 딜러 2명, 힐러 2명으로 나눠 싸워요.',
  field:'탱커(큰 체력과 방벽으로 앞에서 막는 역할), 딜러(상대를 쓰러뜨리는 공격 역할), 힐러(아군 체력을 채워 주는 지원 역할)예요. 팀 명단은 6~7명이라 세트 사이에 선수를 바꿔 넣을 수 있어요.',
  book:[['9.2(b)','한 팀은 딜러 2, 탱커 1, 힐러 2'],['5.1','팀 명단은 6~7명']]},
 {id:'seat',name:'무대 자리 순서',cats:['경기장에서','기본'],
  easy:'관중석에서 보면 무대 양쪽 모두 왼쪽부터 딜러 2, 탱커 1, 힐러 2 순서로 앉아요.',
  field:'자리만 봐도 누가 어떤 역할인지 알 수 있어요. 선수가 바뀌어도 이 순서는 지켜요. 선수끼리 역할을 바꾸는 것도 세트 사이 교체 시간에만 돼요.',
  book:[['9.2(b)(i)','무대 좌석 순서'],['9.2(b)(iii)','역할 바꾸기는 세트 사이에만']]},
 {id:'set',name:'세트와 승리',cats:['경기 진행'],
  easy:'맵 한 판이 한 세트예요. 정규 리그는 3세트를 먼저 따면 이겨요.',
  field:'그래서 한 경기는 길면 5세트까지 가요. 플레이오프는 4세트를 먼저 따야 해서 7세트까지 갈 수 있어요. 맵이 비기면 어느 팀도 세트를 못 가져가요. 세트 사이는 보통 3분, 2세트와 3세트 사이는 5분 쉬어요.',
  book:[['9.1','세트(맵)와 경기, 3세트·4세트 먼저 이기기, 비긴 맵'],['10.1','세트 사이 쉬는 시간']]},
 {id:'modes',name:'전장 모드 5가지',cats:['맵'],
  easy:'맵마다 목표가 달라요. 쟁탈, 호위, 혼합, 밀기, 플래시포인트 5가지예요.',
  field:'쟁탈(가운데 거점을 오래 차지하기), 호위(화물을 끝까지 밀고 가기), 혼합(거점을 차지한 뒤 화물 밀기), 밀기(로봇을 상대 쪽으로 더 멀리 보내기), 플래시포인트(여러 거점을 돌아가며 먼저 차지하기). 한 경기의 처음 5세트 안에 5가지가 한 번씩 나와요. 쟁탈 맵에는 "부산"도 있어요.',
  book:[['9.4.1','모드 5가지, 처음 5세트 안에 모드마다 한 번씩'],['9.4.2','스테이지 3 맵 목록']]},
 {id:'pick',name:'진 팀이 다음 맵 고르기',cats:['맵','경기 진행'],
  easy:'세트를 진 팀이 다음 세트의 맵을 골라요.',
  field:'지고 있는 팀이 자기에게 유리한 맵을 골라 따라잡을 기회를 얻어요. 같은 맵은 다른 맵을 다 하기 전엔 한 경기에서 다시 나오지 않아요. 플레이오프 첫 세트는 순위가 높은 팀이 먼저 골라요.',
  book:[['9.5 (3)(b)','진 팀이 다음 맵 고르기'],['9.4.1','같은 맵은 다시 안 나옴']]},
 {id:'ban',name:'영웅 금지 (밴)',cats:['영웅'],
  easy:'세트마다 두 팀이 영웅을 하나씩 금지해요. 금지된 영웅은 그 세트에서 두 팀 모두 못 써요.',
  field:'영웅은 게임 속 캐릭터예요. 상대가 금지한 영웅과 같은 역할(탱커·딜러·힐러)의 영웅은 금지할 수 없어요. 한 팀이 한 경기에서 같은 영웅을 두 번 금지할 수도 없어요. 앞 세트를 진 팀이 먼저 금지할지 나중에 할지 정해요.',
  book:[['9.5 (1)','영웅 금지 수, 역할, 두 팀 모두 적용'],['9.5 (2)','금지 순서 정하기']]},
 {id:'swap',name:'영웅 바꾸기',cats:['영웅'],
  easy:'세트 중에도 다른 영웅으로 바꿀 수 있어요. 다만 자기 역할 안에서만 바꿔요.',
  field:'쓰러졌거나 출발 지점에 돌아갔을 때 바꿔요. 상대 조합을 보고 맞춰 바꾸는 게 오버워치만의 볼거리라, 해설자가 자주 짚어 줘요. 탱커는 탱커 영웅 안에서만 고를 수 있어요.',
  book:[['9.2(b)','역할 고정 (역할 안에서만 고르기)']]},
 {id:'pause',name:'경기 멈춤 (퍼즈)',cats:['경기 진행'],
  easy:'버그나 장비 문제가 생기면 경기를 잠깐 멈춰요.',
  field:'선수가 직접 멈출 수는 없고, 채팅으로 요청하면 운영진이 멈춰요. 서버가 통째로 멈추면 자동으로 멈춰요. 관중석에서는 잠깐 기다리면 다시 시작해요.',
  book:[['9.8(b)','경기 멈춤']]},
 {id:'rank',name:'순위 정하기',cats:['경기 진행'],
  easy:'정규 리그는 이긴 경기 수로 순위를 정해요.',
  field:'이긴 수가 같으면 세트 득실(딴 세트 빼기 잃은 세트), 그다음은 두 팀의 맞대결로 정해요. 그래도 같으면 순위 결정전을 해요. 1~4위는 플레이오프로, 5~8위는 최종 진출전으로 가고 9위는 탈락이에요.',
  book:[['10.4','이긴 수가 같을 때'],['6.2.1','순위별 진출']]}
];
const homeRules=['roles','set','modes'];
const ruleFine='조항 번호는 <a href="https://drive.google.com/file/d/1nCxhZNpYGx0WLSPqJ6pgMbuFUEgB2Wig/view" target="_blank" rel="noopener">OWCS 아시아 2026 스테이지 3 공식 규정</a>(WDG, 2026.9.4 개정, 영문)과 대조했고, 문장은 규정을 옮기지 않고 풀어 썼어요. 영웅을 바꾸는 방법처럼 게임 자체의 규칙은 규정집에 없어서 역할 조항만 적었어요.';

// 직관 준비: 경기장 가는 법. 공식 규정 6.2.1.2(와우산로 94)와 인벤 기사(홍익대 아트앤디자인밸리 지하 1층) 기준
const parkInfo={[WDG]:{go:'서울 마포구 와우산로 94, 홍익대학교 아트앤디자인밸리 지하 1층. 지하철 6호선 상수역, 2호선 홍대입구역에서 걸어서',car:'홍대 주변은 주차가 어려워요. 대중교통을 이용하세요',home:null}};
// 지도 좌표 [위도, 경도]: 홍익대학교 정문 근처 (건물 입구까지는 확인 안 함)
const parkGeo={[WDG]:[37.5507,126.9244]};
const mapQuery={[WDG]:'홍익대학교 아트앤디자인밸리'};
const homeSeatNote='팀별로 나뉜 응원석이 있는지는 확인하지 못했어요. 예매처 좌석도를 확인하세요';
const seats=[
  ['가운데','무대 위 선수와 큰 화면이 함께 보여요',true],
  ['앞쪽','선수 표정과 손이 가까이 보여요'],
  ['뒤쪽','큰 화면 전체가 한눈에 들어와요']
];
const prep=[
  ['ticket','모바일 티켓','티켓링크 앱에 로그인돼 있는지 미리 확인'],['battery','보조배터리','티켓 QR과 사진 찍느라 금방 닳아요'],
  ['cheer','응원 도구','응원하는 팀 유니폼이나 응원 문구 종이'],['trash','작은 봉투','쓰레기는 들고 나와요']
];
const prepFine='음식·음료와 응원 도구 반입 기준은 티켓링크 예매 안내를 확인하세요.';
const cheer=[
  ['선수 닉네임 부르기','세트를 따거나 멋진 장면이 나오면 선수 닉네임을 불러요'],
  ['한타 때 함성','양 팀이 한꺼번에 붙는 한타(팀 전투)와 궁극기(모아 뒀다 쓰는 큰 기술)가 터질 때 가장 크게 환호해요'],
  ['큰 화면과 해설','경기 장면은 큰 화면에 나와요. 해설을 들으며 보면 처음이어도 흐름을 따라가기 쉬워요']
];
const noSongs=true;   // 응원가가 없는 종목: 준비 탭의 "응원가 미리 듣기" 줄을 숨김
const clubUrl={};
const leagueSite=['OWCS 아시아 (WARA.GG)','https://www.wara.gg/ko'];

// 이 종목 한눈에 (룰 탭 맨 위): [이름표, 큰 글씨, 작은 설명]
const glance=[['선수','한 팀 5명','탱커 1 · 딜러 2 · 힐러 2'],['경기 방식','3세트 먼저','플레이오프는 4세트 먼저'],['이기는 법','세트를 먼저 따는 팀','세트마다 맵과 목표가 바뀌어요']];

// 직관 기록: 기록이 없을 때 홈에 보여 줄 예시 2장 [날짜, 상대(몇 번째 뒤 팀), 내 팀 세트, 상대 세트, 메모]
const diaryExamples=[['2026-10-11',1,3,1,'처음 본 오버워치 직관. 한타 때 다 같이 소리 지름'],['2026-10-04',2,2,3,'5세트까지 가서 아쉽게 짐']];
const scoreLabel='세트';

// 시즌은 이렇게 (룰 탭): 공식 규정 6.2.1 기준
const season={sum:'정규 리그 팀당 8경기',note:'2026 스테이지 3 · 공식 규정 기준',rows:[
  ['정규 리그','9팀이 한 번씩 맞붙어요. 팀당 8경기, 3세트 먼저 (10.2~25)'],
  ['시드 결정전','1~4위끼리 한 번 더 맞붙어 플레이오프 순서를 정해요'],
  ['최종 진출전','5~8위 가운데 2팀이 플레이오프에 올라가요. 9위는 탈락'],
  ['지역 플레이오프','6팀 토너먼트, 4세트 먼저 (11.6~8). 1·2위는 두 번째 판부터. T1 우승'],
  ['그다음','상위 4팀이 OWCS 아시아 그랜드 파이널에 나가요 (11.11~22, 메인 스테이지는 부산 벡스코)']]};

return {sides,noSongs,season,games,glance,teams,parkShort,book,bookNote,bookFine,nextGame,nextNote,bookNow,ruleCats,rules,homeRules,ruleFine,
  parkInfo,parkGeo,mapQuery,homeSeatNote,seats,prep,prepFine,cheer,clubUrl,leagueSite,diaryExamples,scoreLabel};
})();
