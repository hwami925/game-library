// STEP 25: 학생별 데이터 저장소. 학생 ID는 영문 소문자/숫자/하이픈만 사용합니다.
window.STUDENT_DATABASE = {
  hoshino: {
    id: "hoshino", name: "타카나시 호시노", shortName: "호시노",
    school: "아비도스 고등학교", club: "대책위원회", grade: "3학년",
    age: "17살", height: "145cm", birthday: "1월 2일", hobby: "낮잠, 빈둥대기",
    introduction: ["아저씨 같은 말투를 즐겨 쓰며 업무보다는 장난치기를 좋아한다.", "때로는 위원회에 부족한 부분을 채워주며, 일이 시작되면 다른 아이들을 지켜주기 위해 가장 앞에서 분투한다."],
    sdImage: "../images/bluearchive/profiles/hoshino.png",
    variants: {
      default: { name: "호시노", label: "DEFAULT", image: "../images/bluearchive/variants/hoshino/default.png", memorialImage: "../images/bluearchive/memorial/hoshino/default.png", memorialVideo: "z8RGNS2H3uY", weaponImage: "../images/bluearchive/weapons/hoshino/default.png", weaponName: "호루스의 눈 + 진압 방패 '아이언 호루스'", weaponType: "SG", role: "탱커", attackType: "관통", defenseType: "중장갑", equipment: ["../images/bluearchive/equipment/shoes.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/charm.png", "../images/bluearchive/equipment/favorite/hoshino.png"], exVideo: "../images/bluearchive/skills/hoshino/defalult-ex.mp4", skills: { ex:[435,501,566,632,697], basic:[100,105,110,130,135,140,160,165,171,191], enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6], sub:[108,113,118,140,145,151,172,178,183,205] } },
      swimsuit: {
        name: "호시노(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/hoshino/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/hoshino/swimsuit.png", memorialVideo: "_mms5xHEql0", detailsReady: true,
        weaponImage: "../images/bluearchive/weapons/hoshino/default.png", weaponName: "호루스의 눈 + 진압 방패 '아이언 호루스'", weaponType: "SG",
        role: "서포터", attackType: "폭발", defenseType: "특수장갑",
        equipment: ["../images/bluearchive/equipment/shoes.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/charm.png"],
        exVideo: "../images/bluearchive/skills/hoshino/swimsuit-ex.mp4",
        skills: {
          ex: { attack: [26.5,28.5,32.5,34.5,38.5], explosive: [68.3,73.4,83.6,88.8,99], cost: [6,6,6,6,5] },
          basic: { damage: [283,297,312,340,354,368,397,411,425,454], heal: [75,75,75,82.6,82.6,82.6,90.1,90.1,90.1,97.6] },
          enhanced: [11.2,11.4,11.7,12.8,13.1,13.4,14.5,14.8,15.1,16.2],
          sub: [360,378,396,468,486,504,576,594,612,684]
        }
      },
      armed: {
        name: "호시노(무장)", label: "ARMED", image: "../images/bluearchive/variants/hoshino/armed.png",
        memorialImage: "../images/bluearchive/memorial/hoshino/armed.png", memorialVideo: "ZgMRJAkPYwo", detailsReady: true,
        weaponType: "SG", attackType: "신비", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/watch.png"],
        modes: {
          defense: {
            role: "탱커", weaponImage: "../images/bluearchive/weapons/hoshino/default.png",
            weaponName: "호루스의 눈 + 진압 방패 '아이언 호루스'",
            exVideo: "../images/bluearchive/skills/hoshino/armed-defense-ex.mp4",
            skills: {
              ex: {attack:[82.5,94.9,119,132,156], hp:[39.5,42.4,54.3,57.2,69.1], cost:[4,4,4,4,4]},
              basic:[12.7,13.3,13.9,16.5,17.1,17.8,20.3,20.9,21.6,24.1],
              enhanced:[11.2,11.4,11.7,12.8,13.1,13.4,14.5,14.8,15.1,16.2],
              sub:[10.1,10.6,11.1,13.2,13.7,14.2,16.2,16.7,17.2,19.3]
            }
          },
          attack: {
            role: "딜러", weaponImage: "../images/bluearchive/weapons/hoshino/armed-attack.png",
            weaponName: "호루스의 눈 + 보조 권총", 
            exVideo: "../images/bluearchive/skills/hoshino/armed-attack-ex.mp4",
            skills: {
              ex: {single:[78.5,90.3,113,125,149], area:[264,304,383,423,503], cost:[6,6,6,6,6]},
              basic:[211,221,232,274,284,295,337,348,358,400],
              enhanced:[11.2,11.7,12.3,14.5,15.1,15.6,17.9,18.4,19,21.2],
              sub: {ignore:[60,60,60,60,60,60,60,60,60,85], attack:[7.4,7.7,8.1,9.6,9.9,10.3,11.8,12.2,12.5,14], damage:[79,83,86.9,102,106,110,126,130,134,150]}
            }
          }
        }
      }
    }
  },
  makoto: {
    id: "makoto", name: "하누마 마코토", shortName: "마코토",
    school: "게헨나 학원", club: "만마전", grade: "3학년",
    age: "18살", height: "169cm", birthday: "3월 19일", hobby: "계획, 음모 꾸미기, 이부키랑 놀아주기",
    introduction: [
      "게헨나의 학생회 만마전의 회장이다.",
      "남을 깔보는 것을 좋아하는 학생회장이지만, 그 실상은 가오가 몸을 지배하는 바보이자 쫄보이다.",
      "선도부에게 유치한 트집을 잡고 정신승리를 하거나 상대방에게 막말을 내뱉는 등 허세를 부리곤 한다."
    ],
    sdImage: "../images/bluearchive/profiles/makoto.png",
    variants: {
      default: {
        name: "마코토", label: "DEFAULT", image: "../images/bluearchive/variants/makoto/default.png",
        memorialImage: "../images/bluearchive/memorial/makoto/default.png", memorialVideo: "oYy19ROA9-s",
        weaponImage: "../images/bluearchive/weapons/makoto/default.png", weaponName: "유아독존", weaponType: "SR",
        role: "딜러 · SPECIAL", attackType: "관통", defenseType: "특수장갑",
        equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/watch.png"],
        exVideo: "../images/bluearchive/skills/makoto/default-ex.mp4", // 기본 의상 EX 영상 파일명이 확인되면 경로 입력
        skills: {
          ex: {few:[155,179,226,249,296], mid:[311,358,451,498,592], many:[519,597,753,831,987], cost:[6,6,6,6,6]},
          basic:[8.3,8.7,9.2,10.8,11.2,11.7,13.3,13.8,14.2,15.8],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[15.9,16.7,17.5,20.7,21.5,22.3,25.5,26.3,27,30.2]
        }
      },
      swimsuit: {
        name: "마코토(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/makoto/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/makoto/swimsuit.png", memorialVideo: "bqd3crd66XU",
        weaponImage: "../images/bluearchive/weapons/makoto/default.png", weaponName: "유아독존", weaponType: "SR",
        role: "딜러 · STRIKER", attackType: "신비", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/watch.png"],
        exVideo: "../images/bluearchive/skills/makoto/swimsuit-ex.mp4", // 수영복 EX 영상 파일명이 확인되면 경로 입력
        skills: {
          ex: {single:[145,166,210,232,275], few:[169,194,245,270,321], many:[401,461,581,642,762], cost:[6,6,6,6,6]},
          basic:[17.5,18.3,19.2,22.7,23.6,24.5,28,28.9,29.7,33.2],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub: {crit:[10,10.5,11,13.1,13.6,14.1,16.1,16.6,17.1,19.1], defense:[11.4,12,12.6,14.9,15.5,16,18.3,18.9,19.5,21.8]}
        }
      }
    }
  }  ,iroha: {
    id: "iroha", name: "나츠메 이로하", shortName: "이로하",
    school: "게헨나 학원", club: "만마전", grade: "2학년",
    age: "16살", height: "151cm", birthday: "11월 16일", hobby: "독서, 땡땡이 치기",
    introduction: [
      "무능한 상사인 마코토와는 다르게 현실을 직시하며 이성적인 대응을 하는, 비교적 유능한 부하로서 고생하는 모습을 보여준다.",
      "귀차니즘으로 가득한 이로하이지만, 게헨나와 학생회장 마코토가 일으키는 말썽 때문에 매일 불평과 한숨을 내쉬면서 업무를 해결해 나간다."
    ],
    sdImage: "../images/bluearchive/profiles/iroha.png",
    variants: {
      default: {
        name: "이로하", label: "DEFAULT", image: "../images/bluearchive/variants/iroha/default.png",
        memorialImage: "../images/bluearchive/memorial/iroha/default.png", memorialVideo: "K7He_Ci-OY4",
        weaponImage: "../images/bluearchive/weapons/iroha/default.png", weaponName: "만마전 제식 권총", weaponType: "HG",
        role: "딜러 · SPECIAL", attackType: "신비", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/badge.png", "../images/bluearchive/equipment/watch.png", "../images/bluearchive/equipment/favorite/iroha.png"],
        exVideo: "../images/bluearchive/skills/iroha/default-ex.mp4",
        skills: {
          ex: {attack:[11.2,15.5,22.9,28.8,38.5], cost:[8,8,7,7,6]},
          basic:[43.8,46,48.3,57,59.2,61.4,70.2,72.3,74.6,83.3],
          tankBasic:[279,293,307,363,377],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[9.1,9.5,10,11.8,12.3,12.7,14.5,15,15.5,17.3]
        }
      },
      swimsuit: {
        name: "이로하(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/iroha/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/iroha/swimsuit.png", memorialVideo: "wgRuYUZV_zw",
        weaponImage: "../images/bluearchive/weapons/iroha/default.png", weaponName: "만마전 제식 권총", weaponType: "HG",
        role: "딜러 · STRIKER", attackType: "폭발", defenseType: "특수장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/badge.png", "../images/bluearchive/equipment/watch.png"],
        exVideo: "../images/bluearchive/skills/iroha/swimsuit-ex.mp4",
        skills: {
          ex: {damage:[881,1013,1278,1410,1674], cost:[4,4,4,4,4]},
          basic:[13.7,14.4,15.1,17.9,18.6,19.3,22,22.7,23.4,26.1],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[13.2,13.9,14.6,17.2,17.9,18.5,21.2,21.9,22.5,25.2]
        }
      }
    }
  }
  ,ibuki: {
    id: "ibuki", name: "탄가 이부키", shortName: "이부키",
    school: "게헨나 학원", club: "만마전", grade: "1학년",
    age: "11살", height: "128cm", birthday: "4월 14일", hobby: "예술과 복습, 인형 모으기",
    introduction: ["굉장히 어리고 귀여운 외모에 행동조차 어린애 같아 마코토와 이로하를 비롯한 만마전의 부원들에게 굉장히 과보호를 받고 있다."],
    sdImage: "../images/bluearchive/profiles/ibuki.png",
    variants: {
      default: {
        name: "이부키", label: "DEFAULT", image: "../images/bluearchive/variants/ibuki/default.png",
        memorialImage: "../images/bluearchive/memorial/ibuki/default.png", memorialVideo: "jgmHxdVy2JI",
        weaponImage: "../images/bluearchive/weapons/ibuki/default.png", weaponName: "빵야빵야! 쨩", weaponType: "AR",
        role: "서포터 · STRIKER", attackType: "신비", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/charm.png"],
        exVideo: "../images/bluearchive/skills/ibuki/default-ex.mp4",
        exVideos: {normal:"../images/bluearchive/skills/ibuki/default-ex.mp4",tank:"../images/bluearchive/skills/ibuki/default-tank-ex.mp4"},
        skills: {
          ex: {normal:[26.4,30.4,38.3,42.3,50.2], tank:[246,256,274,283,302], normalCost:[3,3,3,3,3],tankCost:[5,5,5,5,5]},
          basic: {damage:[204,214,225,266,276,286,327,337,347,388], attackDown:[18.6,18.6,18.6,20.4,20.4,20.4,22.3,22.3,22.3,24.1]},
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[90,94.5,99,117,121,126,144,148,153,171]
        }
      },
      swimsuit: {
        name: "이부키(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/ibuki/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/ibuki/swimsuit.png", memorialVideo: "vIANe8IrueE",
        weaponImage: "../images/bluearchive/weapons/ibuki/default.png", weaponName: "빵야빵야! 쨩", weaponType: "AR",
        role: "서포터 · SPECIAL", attackType: "폭발", defenseType: "특수장갑",
        equipment: ["../images/bluearchive/equipment/shoes.png", "../images/bluearchive/equipment/badge.png", "../images/bluearchive/equipment/charm.png"],
        exVideo: "../images/bluearchive/skills/ibuki/swimsuit-ex1.mp4",
        exVideos: {first:"../images/bluearchive/skills/ibuki/swimsuit-ex1.mp4",second:"../images/bluearchive/skills/ibuki/swimsuit-ex2.mp4"},
        skills: {
          ex: {damage:[31.9,36.7,46.3,51.1,60.7], firstCost:[0,0,0,0,0],secondCost:[3,3,3,3,3]},
          basic: {tank:[7.9,8.3,8.7,10.3,10.7,11.1,12.7,13.1,13.5,15.1],dealer:[7.9,8.3,8.7,10.3,10.7,11.1,12.7,13.1,13.5,15.1],support:[7.5,7.9,8.3,9.8,10.2,10.5,12,12.4,12.8,14.3]},
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[10.6,11.2,11.7,13.8,14.4,14.9,17,17.6,18.1,20.2]
        }
      }
    }
  }
  ,satsuki: {
    id: "satsuki", name: "쿄고쿠 사츠키", shortName: "사츠키",
    school: "게헨나 학원", club: "만마전", grade: "3학년",
    age: "17살", height: "172cm", birthday: "4월 10일", hobby: "마인드컨트롤 연구, 쇼핑",
    introduction: [
      "만마전의 정보부장 직위를 맡고 있다.",
      "타인을 조종하는 것에 관심이 많은지 세뇌 프로그램이나 최면술 등을 신봉하고 있다.",
      "야심찬 계획을 세우지만 실제로 성공한 사례는 드물다."
    ],
    sdImage: "../images/bluearchive/profiles/satsuki.png",
    variants: {
      default: {
        name: "사츠키", label: "DEFAULT", image: "../images/bluearchive/variants/satsuki/default.png",
        memorialImage: "../images/bluearchive/memorial/satsuki/default.png", memorialVideo: "G2uP3HGnHgU",
        weaponImage: "../images/bluearchive/weapons/satsuki/default.png", weaponName: "NK 델타", weaponType: "HG",
        role: "딜러 · SPECIAL", attackType: "폭발", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/watch.png"],
        exVideo: "../images/bluearchive/skills/satsuki/default-ex.mp4",
        skills: {
          ex: {pierce:[366,421,531,586,696], damage:[870,1000,1261,1392,1653], cost:[3,3,3,3,3]},
          basic:[14.3,15,15.7,18.6,19.3,20,22.9,23.6,24.3,27.2],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[9.1,9.5,10,11.8,12.3,12.7,14.5,15,15.5,17.3]
        }
      },
      swimsuit: {
        name: "사츠키(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/satsuki/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/satsuki/swimsuit.png", memorialVideo: "Y8Abx6xcdL4",
        weaponImage: "../images/bluearchive/weapons/satsuki/default.png", weaponName: "NK 델타", weaponType: "HG",
        role: "힐러 · STRIKER", attackType: "진동", defenseType: "탄력장갑",
        equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/necklace.png"],
        exVideo: "../images/bluearchive/skills/satsuki/swimsuit-ex.mp4",
        skills: {
          ex: {ally:[164,189,238,263,312], self:[115,115,132,132,150], cost:[2,2,2,2,2]},
          basic: {defense:[20.3,20.3,20.3,22.3,22.3,22.3,24.4,24.4,24.4,26.4], damage:[197,207,217,236,246,256,275,285,295,315]},
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub: {heal:[48.6,51,53.5,63.2,65.6,68,77.8,80.2,82.6,92.3], attack:[10.3,10.8,11.3,13.4,13.9,14.4,16.5,17,17.5,19.6]}
        }
      }
    }
  }
  ,chiaki: {
    id: "chiaki", name: "모토미야 치아키", shortName: "치아키",
    school: "게헨나 학원", club: "만마전", grade: "2학년",
    age: "16살", height: "167cm", birthday: "9월 22일", hobby: "주간지 발행, 친구 사귀기",
    introduction: [
      "게헨나 학생회 만마전의 의뢰이자 잡책을 맡고 있는 서기.",
      "마코토의 행각을 한심하게 바라보는 이로하와 달리 마코토의 모습을 보면서 재미있어하며 좋아하는 타입.",
      "서기라는 포지션 때문에 마코토가 말을 하다가 도중에 끼어들기도 하며, 사진기를 휴대하고 다니면서 사건을 기록한다."
    ],
    sdImage: "../images/bluearchive/profiles/chiaki.png",
    variants: {
      default: {
        name: "치아키", label: "DEFAULT", image: "../images/bluearchive/variants/chiaki/default.png",
        memorialImage: "../images/bluearchive/memorial/chiaki/default.png", memorialVideo: "rFt2PfTdXJo",
        weaponImage: "../images/bluearchive/weapons/chiaki/default.png", weaponName: "돌격소총", weaponType: "AR",
        role: "딜러 · STRIKER", attackType: "진동", defenseType: "특수장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/charm.png"],
        exVideo: "../images/bluearchive/skills/chiaki/default-ex.mp4",
        skills: {
          ex: {damage:[1459,1677,2115,2334,2772], cost:[6,6,6,6,6]},
          basic:[32.9,34.6,36.2,42.8,44.5,46.1,52.7,54.3,56,63.1],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[24.7,25.9,27.2,32.1,33.3,34.6,39.5,40.8,42,46.9]
        }
      },
      swimsuit: {
        name: "치아키(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/chiaki/swimsuit.png",
        memorialImage: "../images/bluearchive/memorial/chiaki/swimsuit.png", memorialVideo: "7AezlUJkQGc",
        weaponImage: "../images/bluearchive/weapons/chiaki/default.png", weaponName: "돌격소총", weaponType: "AR",
        role: "딜러 · SPECIAL", attackType: "관통", defenseType: "중장갑",
        equipment: ["../images/bluearchive/equipment/hat.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/watch.png"],
        exVideo: "../images/bluearchive/skills/chiaki/swimsuit-ex.mp4",
        skills: {
          ex: {first:[530,610,769,849,1008], second:[267,307,387,427,508], cost:[4,4,4,4,4]},
          basic:[14,14.7,15.4,18.2,19,19.7,22.5,23.2,23.9,26.7],
          enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6],
          sub:[15.9,16.7,17.5,20.7,21.5,22.3,25.5,26.3,27,30.2]
        }
      }
    }
  }
,kasumi: {
    id: "kasumi", name: "키누가와 카스미", shortName: "카스미",
    school: "게헨나 학원", club: "온천개발부", grade: "2학년",
    age: "16살", height: "148cm", birthday: "5월 24일", hobby: "폭파, 온천개발",
    introduction: ["온천개발부의 부장으로 온천 개발에 광기에 가까운 집착을 보인다.", "온천 수맥을 찾아내는 능력이 있다고 하며 무전기로 메구와 부원들에게 굴착 위치를 지시한다.", "온천 개발을 위해 폭파와 철거를 일삼아 지명수배가 내려져 있으며 다른 자치구에서도 유명하다."],
    sdImage: "../images/bluearchive/profiles/kasumi.png",
    variants: { default: {
      name: "카스미", label: "DEFAULT", image: "../images/bluearchive/variants/kasumi/default.png",
      memorialImage: "../images/bluearchive/memorial/kasumi/default.png", memorialVideo: "Y636d4zK_Ak",
      weaponImage: "../images/bluearchive/weapons/kasumi/default.png", weaponName: "레드 렉터", weaponType: "HG",
      role: "딜러 · STRIKER", attackType: "진동", defenseType: "중장갑",
      equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/hairpin.png", "../images/bluearchive/equipment/watch.png"],
      exVideo: "../images/bluearchive/skills/kasumi/default-ex.mp4",
      skills: { ex: { defense:[17.6,20.3,25.6,28.2,33.5], damage:[227.6,261.9,330.1,363.9,432.5], cost:[4,4,4,4,4]}, basic:[227,238,250,295,307,318,363,375,386,432], enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6], sub:[633,665,697,824,855,887,1014,1045,1077,1204] }
    }, swimsuit: {
      name: "카스미(수영복)", label: "SWIMSUIT", image: "../images/bluearchive/variants/kasumi/swimsuit.png",
      memorialImage: "../images/bluearchive/memorial/kasumi/swimsuit.png", memorialVideo: "xTCUvl7UM8A",
      weaponImage: "../images/bluearchive/weapons/kasumi/default.png", weaponName: "레드 렉터", weaponType: "HG",
      role: "서포터 · SPECIAL", attackType: "관통", defenseType: "특수장갑",
      equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/watch.png"],
      exVideo: "../images/bluearchive/skills/kasumi/swimsuit-ex.mp4",
      skills: { ex: { single:[331,380,480,530,629], bonus:[21.6,24.8,31.36,34.5,41], area:[86.7,99.7,125,138,164], cost:[3,3,3,3,3]}, basic:{damage:[126,133,139,164,171,177,202,209,215,240], bonus:[10,10.5,11,13.1,13.6,14.1,16.1,16.6,17.1,19.1]}, enhanced:[14,14.7,15.4,18.2,18.9,19.6,22.4,23.1,23.8,26.6], sub:[15.9,16.7,17.5,20.7,21.5,22.3,25.5,26.3,27,30.2] }
    } }
  }
  ,megu: {
    id: "megu", name: "시모쿠라 메구", shortName: "메구",
    school: "게헨나 학원", club: "온천개발부", grade: "3학년",
    age: "17살", height: "164cm", birthday: "4월 25일", hobby: "철거",
    introduction: ["온천개발부의 중추이자 개발현장의 작업반장.", "매사의 모든 문제를 '치워버리는' 것으로 해결할 수 있다고 믿는다. 호탕하고 시원한 성격, 발군의 철거 능력으로 온천개발부 모두에게서 두터운 신임을 얻고 있다."],
    sdImage: "../images/bluearchive/profiles/megu.png",
    variants: { default: {
      name: "메구", label: "DEFAULT", image: "../images/bluearchive/variants/megu/default.png",
      memorialImage: "../images/bluearchive/memorial/megu/default.png", memorialVideo: "A4Ffp7l8MaQ",
      weaponImage: "../images/bluearchive/weapons/megu/default.png", weaponName: "메그마 파워!", weaponType: "FT",
      role: "딜러 · STRIKER", attackType: "폭발", defenseType: "특수장갑",
      equipment: ["../images/bluearchive/equipment/gloves.png", "../images/bluearchive/equipment/bag.png", "../images/bluearchive/equipment/watch.png"],
      exVideo: "../images/bluearchive/skills/megu/default-ex.mp4",
      skills: { ex: {damage:[354,407,513,566,619], attack:[16.7,16.7,16.7,16.7,19.2], cost:[5,5,5,5,5]}, basic:[17.9,18.8,19.7,23.3,24.2,25.1,28.7,29.6,30.5,34.1], enhanced:[11.2,11.4,11.7,12.8,13.1,13.4,14.5,14.8,15.1,16.2], sub:[30,31.5,33,39,40.5,42,48,49.5,51,57] }
    } }
  }
,
  moe: {
  "id": "moe",
  "name": "카제쿠라 모에",
  "shortName": "모에",
  "school": "SRT 특수학원",
  "club": "RABBIT 소대",
  "grade": "1학년",
  "age": "15살",
  "height": "163cm",
  "birthday": "9월 13일",
  "hobby": "불꽃놀이",
  "introduction": [
    "SRT 특수학원 RABBIT 소대의 오퍼레이터. 콜사인은 래빗 3.",
    "SRT 특수학원의 무기를 동경해 입학했으나 학원이 폐쇄되면서 공원에서 소대원들과 노숙하고 있다. 폭파를 좋아하지만 오퍼레이터로서의 능력은 확실하며 막대사탕을 즐긴다."
  ],
  "sdImage": "../images/bluearchive/profiles/moe.png",
  "variants": {
    "default": {
      "name": "모에",
      "label": "DEFAULT",
      "image": "../images/bluearchive/variants/moe/default.png",
      "memorialImage": "../images/bluearchive/memorial/moe/default.png",
      "memorialVideo": "GF4nXd0bpsM",
      "weaponImage": "../images/bluearchive/weapons/moe/default.png",
      "weaponName": "RABBIT-224식 권총 + RABBIT 소대 건쉽",
      "weaponType": "HG",
      "role": "딜러 · SPECIAL",
      "attackType": "관통",
      "defenseType": "경장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/bag.png",
        "../images/bluearchive/equipment/watch.png",
        "../images/bluearchive/equipment/favorite/moe.png"
      ],
      "exVideo": "../images/bluearchive/skills/moe/default-ex.mp4",
      "skills": {
        "ex": {
          "damage": [
            306,
            352,
            398,
            443,
            489
          ],
          "burn": [
            50.9,
            50.9,
            58.5,
            58.5,
            66.2
          ],
          "cost": [
            4,
            4,
            4,
            4,
            4
          ]
        },
        "basic": {
          "damage": [
            100,
            105,
            110,
            120,
            125,
            130,
            140,
            145,
            150,
            160
          ],
          "stun": [
            1.2,
            1.2,
            1.2,
            1.4,
            1.4,
            1.4,
            1.5,
            1.5,
            1.5,
            1.6
          ]
        },
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          9.1,
          9.5,
          10,
          11.8,
          12.3,
          12.7,
          14.5,
          15,
          15.5,
          17.3
        ]
      },
      "favoriteName": "클레이모어 악력기"
    },
    "swimsuit": {
      "name": "모에(수영복)",
      "label": "SWIMSUIT",
      "image": "../images/bluearchive/variants/moe/swimsuit.png",
      "memorialImage": "../images/bluearchive/memorial/moe/swimsuit.png",
      "memorialVideo": "0ad6zRZjAh4",
      "weaponImage": "../images/bluearchive/weapons/moe/default.png",
      "weaponName": "RABBIT-224식 권총 + RABBIT 소대 건쉽",
      "weaponType": "HG",
      "role": "딜러 · STRIKER",
      "attackType": "진동",
      "defenseType": "특수장갑",
      "equipment": [
        "../images/bluearchive/equipment/shoes.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/watch.png"
      ],
      "exVideo": "../images/bluearchive/skills/moe/swimsuit-ex.mp4",
      "skills": {
        "ex": {
          "single": [
            995,
            1145,
            1443,
            1593,
            1892
          ],
          "area": [
            199,
            229,
            288,
            318,
            378
          ],
          "cost": [
            6,
            6,
            6,
            6,
            6
          ]
        },
        "basic": [
          312,
          327,
          343,
          405,
          421,
          437,
          499,
          515,
          530,
          593
        ],
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          9.3,
          9.8,
          10.3,
          12.1,
          12.6,
          13.1,
          14.9,
          15.4,
          15.9,
          17.7
        ]
      }
    }
  }
},
  fubuki: {
  "id": "fubuki",
  "name": "네무가키 후부키",
  "shortName": "후부키",
  "school": "발키리 경찰학교",
  "club": "생활안전국",
  "grade": "1학년",
  "age": "15살",
  "height": "148cm",
  "birthday": "10월 21일",
  "hobby": "십자말풀이, 라디오 듣기",
  "introduction": [
    "발키리 경찰학교, 생활안전국의 느긋한 행정지도원.",
    "느긋하고 여유로운 공무원의 삶을 동경하여 발키리 경찰학교에 입학하였다. 어쩌다 생활안전국에 사건이 들어와도 무성의한 태도로만 일관하며, 돈이나 명예에 휩쓸리지 않는 안빈낙도의 삶을 즐기고 있다. 가장 좋아하는 일은 도넛을 먹으며 라디오를 듣는 것."
  ],
  "sdImage": "../images/bluearchive/profiles/fubuki.png",
  "variants": {
    "default": {
      "name": "후부키",
      "label": "DEFAULT",
      "image": "../images/bluearchive/variants/fubuki/default.png",
      "memorialImage": "../images/bluearchive/memorial/fubuki/default.png",
      "memorialVideo": "7gIZqCUsbWs",
      "weaponImage": "../images/bluearchive/weapons/fubuki/default.png",
      "weaponName": "발키리 제식 소총 14호",
      "weaponType": "SR",
      "role": "딜러 · STRIKER",
      "attackType": "관통",
      "defenseType": "중장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/watch.png"
      ],
      "exVideo": "../images/bluearchive/skills/fubuki/default-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            4,
            4,
            4,
            4,
            4
          ],
          "attack": [
            36.5,
            42,
            53,
            58.5,
            69.4
          ]
        },
        "basic": {
          "damage": [
            225,
            237,
            248,
            271,
            282,
            293,
            316,
            327,
            338,
            361
          ],
          "stun": [
            1.9,
            1.9,
            1.9,
            2.1,
            2.1,
            2.1,
            2.3,
            2.3,
            2.3,
            2.5
          ]
        },
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          17.6,
          18.5,
          19.4,
          22.9,
          23.8,
          24.7,
          28.2,
          29.1,
          29.9,
          33.5
        ]
      }
    },
    "swimsuit": {
      "name": "후부키(수영복)",
      "label": "SWIMSUIT",
      "image": "../images/bluearchive/variants/fubuki/swimsuit.png",
      "memorialImage": "../images/bluearchive/memorial/fubuki/swimsuit.png",
      "memorialVideo": "C2euWHcwLk8",
      "weaponImage": "../images/bluearchive/weapons/fubuki/default.png",
      "weaponName": "발키리 제식 소총 14호",
      "weaponType": "SR",
      "role": "딜러 · SPECIAL",
      "attackType": "폭발",
      "defenseType": "중장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/bag.png",
        "../images/bluearchive/equipment/watch.png"
      ],
      "exVideo": "../images/bluearchive/skills/fubuki/swimsuit-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            4,
            4,
            4,
            4,
            4
          ],
          "small": [
            580,
            667,
            841,
            928,
            1102
          ],
          "middle": [
            122,
            140,
            176,
            195,
            231
          ],
          "large": [
            99.7,
            114,
            144,
            159,
            189
          ]
        },
        "basic": {
          "damage": [
            476,
            500,
            524,
            619,
            643,
            667,
            763,
            786,
            810,
            906
          ],
          "area": [
            48.6,
            51.1,
            53.4,
            63.2,
            65.6,
            68.1,
            77.8,
            80.2,
            82.6,
            92.4
          ]
        },
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          15.9,
          16.7,
          17.5,
          20.7,
          21.5,
          22.3,
          25.5,
          26.3,
          27,
          30.2
        ]
      }
    }
  }
}
,
 seia: {
  "id": "seia",
  "name": "유리조노 세이아",
  "shortName": "세이아",
  "school": "트리니티 종합학원",
  "club": "티파티",
  "grade": "3학년",
  "age": "17살",
  "height": "149cm",
  "birthday": "9월 29일",
  "hobby": "수수께끼 풀기, 독서",
  "introduction": [
    "트리니티 종합학원을 구성하고 있는 티파티의 일원이자 <상투스>의 수장.",
    "주변에서는 현학적이고 종잡기 어려운 사람으로 여겨지고, 조금은 제멋대로인 귀족과 같은 면모가 있다. 건강이 돌아온 이후로는 전보다 조금 더 고집스럽고 장난기 있는 어린아이 같은 모습도 종종 보인다."
  ],
  "sdImage": "../images/bluearchive/profiles/seia.png",
  "variants": {
    "default": {
      "name": "세이아",
      "label": "DEFAULT",
      "image": "../images/bluearchive/variants/seia/default.png",
      "memorialImage": "../images/bluearchive/memorial/seia/default.png",
      "memorialVideo": "_ZMUs8GSLco",
      "weaponImage": "../images/bluearchive/weapons/seia/default.png",
      "weaponName": "예리한 광채",
      "weaponType": "HG",
      "role": "서포터 · STRIKER",
      "attackType": "관통",
      "defenseType": "탄력장갑",
      "equipment": [
        "../images/bluearchive/equipment/shoes.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/necklace.png"
      ],
      "exVideo": "../images/bluearchive/skills/seia/default-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            3,
            3,
            3,
            3,
            3
          ],
          "recovery": [
            378,
            435,
            548,
            604,
            718
          ],
          "uses": [
            1,
            1,
            1,
            1,
            2
          ]
        },
        "basic": [
          26.2,
          27.5,
          28.8,
          34.1,
          35.4,
          36.7,
          41.9,
          43.2,
          44.5,
          49.8
        ],
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          102,
          108,
          113,
          133,
          139,
          144,
          164,
          169,
          175,
          195
        ]
      }
    },
    "swimsuit": {
      "name": "세이아(수영복)",
      "label": "SWIMSUIT",
      "image": "../images/bluearchive/variants/seia/swimsuit.png",
      "memorialImage": "../images/bluearchive/memorial/seia/swimsuit.png",
      "memorialVideo": "V5YhuyM6Zgo",
      "weaponImage": "../images/bluearchive/weapons/seia/default.png",
      "weaponName": "예리한 광채",
      "weaponType": "HG",
      "role": "서포터 · STRIKER",
      "attackType": "관통",
      "defenseType": "특수장갑",
      "equipment": [
        "../images/bluearchive/equipment/gloves.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/necklace.png"
      ],
      "exVideo": "../images/bluearchive/skills/seia/swimsuit-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            3,
            3,
            3,
            3,
            3
          ],
          "damage": [
            39,
            44.8,
            56.5,
            62.4,
            74.1
          ]
        },
        "basic": [
          64.9,
          68.1,
          71.4,
          77.9,
          81.1,
          84.4,
          90.9,
          94.1,
          97.4,
          103
        ],
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          16.3,
          17.1,
          17.9,
          21.2,
          22,
          22.8,
          26.1,
          26.9,
          27.7,
          31
        ]
      }
    }
  }
},
 hasumi: {
  "id": "hasumi",
  "name": "하네카와 하스미",
  "shortName": "하스미",
  "school": "트리니티 종합학원",
  "club": "정의실현부",
  "grade": "3학년",
  "age": "17살",
  "height": "179cm",
  "birthday": "12월 12일",
  "hobby": "독서, 사람 관찰",
  "introduction": [
    "트리니티 정의실현부의 이인자.",
    "광란의 아이콘인 부장 츠루기를 대신해 정의실현부의 전술 지휘관 역할도 담당하고 있다. 이 때문에 침착한 지적인 트리니티 여학생처럼 보이기도 하지만, 그녀 역시 정의실현부의 일원이다. 누구보다도 침착하게, 무모한 행동을 하기도 한다."
  ],
  "sdImage": "../images/bluearchive/profiles/hasumi.png",
  "variants": {
    "default": {
      "name": "하스미",
      "label": "DEFAULT",
      "image": "../images/bluearchive/variants/hasumi/default.png",
      "memorialImage": "../images/bluearchive/memorial/hasumi/default.png",
      "memorialVideo": "K1E6BHWhP-U",
      "weaponImage": "../images/bluearchive/weapons/hasumi/default.png",
      "weaponName": "임페일먼트",
      "weaponType": "SR",
      "role": "딜러 · STRIKER",
      "attackType": "관통",
      "defenseType": "중장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/watch.png",
        "../images/bluearchive/equipment/favorite/hasumi.png"
      ],
      "exVideo": "../images/bluearchive/skills/hasumi/default-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            5,
            5,
            5,
            5,
            5
          ],
          "damage": [
            574,
            660,
            832,
            918,
            1091
          ]
        },
        "basic": [
          30,
          31.5,
          33,
          39,
          40.5,
          42,
          48,
          49.5,
          51,
          57
        ],
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          50,
          52.5,
          55,
          65,
          67.5,
          70,
          80,
          82.5,
          85,
          95
        ]
      },
      "favoriteName": "낡은 정의실현부 명부"
    },
    "gym": {
      "name": "하스미(체육복)",
      "label": "GYM",
      "image": "../images/bluearchive/variants/hasumi/gym.png",
      "memorialImage": "../images/bluearchive/memorial/hasumi/gym.png",
      "memorialVideo": "ZaW8AyhBhm8",
      "weaponImage": "../images/bluearchive/weapons/hasumi/default.png",
      "weaponName": "임페일먼트",
      "weaponType": "SR",
      "role": "딜러 · STRIKER",
      "attackType": "신비",
      "defenseType": "특수장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/watch.png"
      ],
      "exVideo": "../images/bluearchive/skills/hasumi/gym-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            "3~5",
            "3~5",
            "3~5",
            "3~5",
            "3~5"
          ],
          "damage": [
            452,
            520,
            656,
            723,
            859
          ]
        },
        "basic": [
          247,
          259,
          272,
          321,
          334,
          346,
          395,
          408,
          420,
          470
        ],
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          21.8,
          22.9,
          24,
          28.4,
          29.5,
          30.5,
          35,
          36,
          37.1,
          41.5
        ]
      }
    },
    "swimsuit": {
      "name": "하스미(수영복)",
      "label": "SWIMSUIT",
      "image": "../images/bluearchive/variants/hasumi/swimsuit.png",
      "memorialImage": "../images/bluearchive/memorial/hasumi/swimsuit.png",
      "memorialVideo": "MV3VxHy1y7U",
      "weaponImage": "../images/bluearchive/weapons/hasumi/default.png",
      "weaponName": "임페일먼트",
      "weaponType": "SR",
      "role": "딜러 · STRIKER",
      "attackType": "관통",
      "defenseType": "경장갑",
      "equipment": [
        "../images/bluearchive/equipment/hat.png",
        "../images/bluearchive/equipment/hairpin.png",
        "../images/bluearchive/equipment/watch.png"
      ],
      "exVideo": "../images/bluearchive/skills/hasumi/swimsuit-ex.mp4",
      "skills": {
        "ex": {
          "cost": [
            5,
            5,
            5,
            5,
            5
          ],
          "damage": [
            455,
            524,
            661,
            729,
            866
          ]
        },
        "basic": {
          "critDamage": [
            12.8,
            13.5,
            14.1,
            16.7,
            17.3,
            18,
            20.5,
            21.2,
            21.8,
            24.4
          ],
          "crit": [
            4.7,
            4.9,
            5.1,
            6.1,
            6.3,
            6.5,
            7.5,
            7.7,
            8,
            8.9
          ]
        },
        "enhanced": [
          14,
          14.7,
          15.4,
          18.2,
          18.9,
          19.6,
          22.4,
          23.1,
          23.8,
          26.6
        ],
        "sub": [
          3.3,
          3.4,
          3.6,
          4.2,
          4.4,
          4.6,
          5.2,
          5.4,
          5.6,
          6.2
        ]
      }
    }
  }
}
};
