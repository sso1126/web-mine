const movies = [
    // 내 인생 영화
    {
        title: "너의 이름은", year: 2016, date: "2016-07-01", rating: 8.4,
        poster: "/2DJCufz3Oa703PbLjNX1pM6MCG2.jpg", type: "mine", rank: null, overview: "시골 마을에 사는 소녀 미츠하와 도쿄에 사는 소년 타키는 서로의 몸이 바뀌는 꿈을 꾸기 시작한다. 처음에는 혼란스러워하던 두 사람은 점차 상대방의 삶에 적응하며 서로에게 호감을 느끼게 된다. 하지만 어느 날, 두 사람은 서로의 존재를 기억하지 못하게 되고, 그들은 다시 만나기 위해 시간을 거슬러 운명적인 여정을 시작한다."
    },

    {
        title: "날씨의 아이", year: 2019, date: "2019-07-19", rating: 7.9,
        poster: "/t6r33klGbbZZjbEkHqsfZ9yahRy.jpg", type: "mine", rank: null, overview: "도쿄로 상경한 고등학생 호다카는 우연히 만난 소녀 히나와 함께 비를 멈추게 하는 능력을 가진 그녀의 힘을 이용해 돈을 벌기 시작한다. 하지만 그들의 관계가 깊어질수록, 히나의 능력에는 큰 대가가 따른다는 사실이 밝혀지고, 두 사람은 서로를 지키기 위해 어려운 선택을 해야 한다."
    },

    {
        title: "목소리의 형태", year: 2016, date: "2016-09-17", rating: 8.3,
        poster: "/aUF10sSW5OVfpK6Ma3vJYd3Tp3A.jpg", type: "mine", rank: null, overview: "어린 시절 청각장애를 가진 소녀 쇼코를 괴롭혔던 쇼야는 죄책감에 시달리며 살아간다. 고등학생이 된 후 쇼코를 다시 만나 과거의 잘못을 사과하고, 두 사람은 서로의 상처를 이해하며 관계를 이어 나간다. 하지만 주변의 시선과 오해로 인해 그들의 우정과 사랑은 시험에 들게 된다."
    },

    {
        title: "마루 밑 아리에티", year: 2010, date: "2010-07-16", rating: 7.6,
        poster: "/1Xz0WSXeXzyTCbHADGBpmEaDpZl.jpg", type: "mine", rank: null, overview: "인간의 집 마루 밑에서 살아가는 소인 가족의 소녀 아리에티는 인간에게 필요한 물건을 몰래 빌려오며 살아가던 중, 소년 쇼우와 만나게 된다. 두 사람은 서로의 세계를 이해하며 우정을 쌓아가지만, 인간과 소인족의 갈등과 위험이 다가오면서 그들의 관계는 위기에 처하게 된다."
    },

    {
        title: "울고 싶은 나는 고양이 가면을 쓴다", year: 2020, date: "2020-06-18", rating: 7.8,
        poster: "/g9ArpDiGMz9OCCCdI1JKmS5JteH.jpg", type: "mine", rank: null, overview: "한 소녀가 고양이 가면을 쓰고 살아가는 이야기를 그린 판타지 드라마 영화. 그녀는 현실에서의 어려움과 상처를 숨기기 위해 가면을 쓰고 살아가지만, 점차 자신의 진정한 감정을 받아들이고 성장해 나가는 과정을 겪게 된다."
    },

    {
        title: "극장판 바이올렛 에버가든", year: 2020, date: "2020-09-18", rating: 8.2,
        poster: "/mBUy2lCwk6fpByQ7GBFKRApKEHb.jpg", type: "mine", rank: null, overview: "바이올렛 에버가든의 이야기를 확장한 극장판 애니메이션. 그녀의 성장과 감정, 그리고 주변 사람들과의 관계를 더욱 깊이 있게 그려낸다."
    },

    {
        title: "시간을 달리는 소녀", year: 2006, date: "2006-07-15", rating: 7.7,
        poster: "/zhvpSzYKUMdAfId2VSU1qLFeW5x.jpg", type: "mine", rank: null, overview: "한 소녀가 시간을 달리는 능력을 갖게 되면서 벌어지는 이야기를 그린 애니메이션 영화. 그녀는 시간 여행을 통해 과거와 현재를 오가며 사랑과 우정, 그리고 성장의 의미를 깨닫게 된다."
    },

    {
        title: "코쿠리코 언덕에서", year: 2011, date: "2011-07-16", rating: 7.5,
        poster: "/uxEVtY5A65qUAjFtuEtt5pAjAJy.jpg", type: "mine", rank: null, overview: "한 소녀가 시골 마을의 오래된 저택에서 벌어지는 신비로운 사건을 경험하며 성장하는 이야기를 그린 애니메이션 영화. 그녀는 마을 사람들과의 관계를 통해 삶의 의미와 소중함을 깨닫게 된다."
    },

    {
        title: "언어의 정원", year: 2013, date: "2013-05-31", rating: 7.5,
        poster: "/5KhyIJiLMJ7M2IuKhzaj1cce4Rd.jpg", type: "mine", rank: null, overview: "한 소년과 소녀가 비 오는 날 우연히 만난 정원에서 서로의 마음을 나누며 성장하는 이야기를 그린 애니메이션 영화. 그들은 서로의 상처와 아픔을 이해하며, 사랑과 희망을 찾아가는 여정을 함께한다."
    },
    
    {
        title: "메리와 마녀의 꽃", year: 2017, date: "2017-07-08", rating: 7.1,
        poster: "/ijeEYI3zIWSsoLAVHYBlIqqFvGm.jpg", type: "mine", rank: null, overview: "한 소녀가 마법의 꽃을 발견하고, 그 꽃의 힘으로 마법 학교에 입학하게 되는 이야기를 그린 애니메이션 영화. 그녀는 새로운 친구들과 함께 모험을 떠나며, 자신의 용기와 잠재력을 발견하게 된다."
    },

];