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
        available: '데스크톱 작업공간에서 사용 가능',
        features: [
            { title: '엔드포인트 설계', body: '메서드, 경로, 매개변수, 응답 예시를 정의하고 API 컬렉션에 정리하세요.' },
            {
                title: 'HTTP 요청 디버깅',
                body: '환경을 전환하고 인증을 설정하며 요청과 함께 응답 헤더와 본문을 확인하세요.'
            },
            {
                title: '응답 검증 및 부하 테스트',
                body: '상태 코드와 응답 내용을 확인하고 동시 실행 수를 조절해 기본 부하 테스트를 실행하세요.'
            },
            { title: 'API 문서 생성', body: '엔드포인트 설명과 응답 예시를 독립형 HTML 문서로 내보내세요.' }
        ],
        roadmap: '개발 예정 기능',
        planned: [
            {
                title: '자동화 테스트 스위트',
                body: '요청 검사를 반복 실행 가능한 테스트 스위트로 묶어 여러 환경에서 API 동작을 검증하세요.'
            },
            {
                title: '모의 API',
                body: '엔드포인트 정의에 따라 예시 응답을 반환해 프런트엔드와 백엔드를 병행 개발할 수 있습니다.'
            },
            {
                title: '트래픽 캡처 및 엔드포인트 생성',
                body: '캡처한 HTTP 트래픽을 확인하고 선택한 요청을 컬렉션에서 편집할 수 있는 엔드포인트로 변환하세요.'
            },
            {
                title: 'MCP를 통한 AI 도구 연결',
                body: '권한을 부여한 AI 클라이언트가 모델 컨텍스트 프로토콜(MCP)을 통해 허용 범위 내에서 API 도구를 찾고 호출할 수 있습니다.'
            }
        ],
        storageHeading: '프로젝트 저장 위치 선택',
        storage: [
            {
                title: '로컬 저장소',
                body: '핵심 데스크톱 기능은 계정이나 원격 측정 없이 기기에서 사용할 수 있습니다. 향후 프로젝트 형식은 iCloud Drive나 OneDrive로 동기화하는 폴더에 저장할 수 있는 로컬 파일을 사용합니다.'
            },
            {
                title: '호스팅 클라우드 · 개발 예정',
                body: '서버를 이용한 프로젝트 동기화 및 팀 협업을 선택할 수 있습니다. 프로젝트 데이터는 사용자가 허용한 경우에만 업로드됩니다.'
            },
            {
                title: '자체 호스팅 서버 · 개발 예정',
                body: '자체 인프라에서 협업 서버를 실행하고 접근 권한과 백업을 직접 관리하세요.'
            }
        ],
        openHeading: 'GNU GPL v3 오픈 소스',
        openBody: 'Neowo의 소스 코드는 공개되어 있습니다. GNU GPL v3에 따라 열람, 수정 및 재배포할 수 있습니다.',
        source: '소스 코드 보기'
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
