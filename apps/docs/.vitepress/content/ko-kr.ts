import type enUS from './en-us';

export default {
    title: 'Neowo',
    titleTemplate: ':title - Neowo',
    description: '로컬 우선 API 엔지니어링 작업공간',

    nav: {
        home: '홈',
        docs: '문서',
        extensions: '확장 기능',
        about: '소개',
        privacy: '개인정보 보호',
        conduct: '행동 강령',
        download: '다운로드'
    },
    docs: {
        group: '시작하기',
        overview: '개요',
        example: '로컬 요청 예제',
        menu: '메뉴',
        outline: '이 페이지의 내용',
        top: '맨 위로',
        prev: '이전 페이지',
        next: '다음 페이지',
        languages: '언어 변경',
        closeLanguages: '언어 선택 창 닫기',
        skip: '본문으로 건너뛰기'
    },
    cookies: {
        settings: '쿠키 설정',
        title: '분석 쿠키',
        description: '동의하시면 Google 애널리틱스를 사용해 웹사이트와 문서의 이용 현황을 파악합니다.',
        reject: '분석 거부',
        accept: '분석 허용',
        close: '닫기'
    },
    appearance: {
        label: '화면 설정',
        auto: '시스템 설정 따르기',
        light: '라이트 모드',
        dark: '다크 모드'
    },
    home: {
        title: '로컬 우선',
        accent: 'API 작업공간',
        intro: 'HTTP 요청을 보내고 응답을 살펴보세요. API 작업은 내 컴퓨터에 보관할 수 있습니다.',
        readDocs: '문서 읽기',
        preview: '로컬 요청 미리보기',
        workspace: '작업공간',
        example: '로컬 예제',
        success: '성공하는 요청',
        failure: '실패하는 요청',
        request: '요청',
        response: '응답',
        send: '보내기',
        headers: '헤더',
        heading: '내 방식으로 API를 개발하세요.',
        features: [
            { title: '로컬 우선', body: '핵심 기능은 계정 없이 오프라인에서 사용할 수 있습니다.' },
            {
                title: '개인정보 보호',
                body: '원격 측정 데이터를 수집하지 않습니다. 프로젝트 데이터는 사용자가 허용할 때만 기기 외부로 전송됩니다.'
            },
            { title: '오픈 소스', body: '데스크톱 앱의 핵심 기능은 무료이며 GPL v3 라이선스로 제공됩니다.' }
        ]
    },
    download: {
        title: 'Neowo 다운로드',
        intro: '운영 체제를 선택하고 프로세서에 맞는 패키지를 찾으세요.',
        platform: '운영 체제',
        sourceTitle: '소스 코드에서 Neowo 실행하기',
        sourceBody: '로컬 요청 가이드에 따라 데스크톱 앱을 실행하고 모의 서버로 시험해 보세요.',
        sourceLink: '로컬 설정 가이드 열기'
    },
    extensions: {
        browser: '브라우저 확장 기능',
        ide: 'IDE 확장 기능',
        unavailable: '아직 제공되지 않음'
    },
    sourcePolicy: '저장소의 행동 강령 전체 읽기',
    product: '제품',
    footer: {
        iconCredits: '아이콘 출처',
        license: 'GPL v3 라이선스',
        features: '기능',
        resources: '자료',
        community: '커뮤니티',
        legal: '법적 정보',
        contribute: '기여하기',
        reportIssue: '문제 신고'
    }
} satisfies typeof enUS;
