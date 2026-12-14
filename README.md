# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

## Contact 메일 전송 (Web3Forms)

문의 폼은 브라우저에서 Web3Forms로 직접 전송합니다. 발급받은 공개용 폼 Access Key를 `nuxt.config.ts`의 `runtimeConfig.public.web3formsAccessKey`에 등록했습니다.

로컬에서는 개발 서버를 다시 시작하고, 배포 사이트에서는 변경된 코드를 배포하면 적용됩니다. 환경별로 다른 폼을 사용하려면 로컬 `.env` 또는 Vercel 환경변수에 `NUXT_PUBLIC_WEB3FORMS_ACCESS_KEY`를 지정하고 재시작·재배포합니다.

메일 수신 주소는 Web3Forms의 폼 설정이 결정합니다. Contact 화면에 표시하는 예시 주소나 `mailto:` 주소와 별개입니다. Access Key는 브라우저 사용을 위해 공개 가능한 폼 식별자이며, 계정 비밀번호·로그인 토큰이 아닙니다.

API가 `success: true`를 반환할 때만 완료 화면을 표시합니다. 실패·시간 초과 시 입력 내용은 유지하며, 자동 재전송하지 않습니다. 실제 수신 확인은 Contact 페이지에서 문의를 제출한 뒤 Web3Forms에 등록한 메일함에서 확인합니다.
