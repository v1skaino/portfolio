#!/usr/bin/env bash
#
# Publica o site em https://viscaino.dev (branch gh-pages, servida pelo GitHub Pages).
#
# ATENÇÃO: só rode com autorização explícita do Lucas. Este script altera o site no ar.
#
# O que ele faz, em ordem:
#   1. Roda `npm run build` (Astro + PDFs do currículo + imagens Open Graph).
#   2. Confere que dist/CNAME existe e aponta pra viscaino.dev.
#   3. Abre a branch gh-pages num worktree temporário (fora do repositório).
#   4. Troca todo o conteúdo dela pelo dist/ (mais um .nojekyll, pra pasta _astro/ ser servida).
#   5. Cria o commit "deploy: <hash curto do HEAD>".
#   6. Mostra o resumo e PERGUNTA antes do push. Sem "s", nada sobe.
#   7. Apaga o worktree temporário, com ou sem push.
#
# Uso: bash scripts/publicar.sh
set -euo pipefail

RAIZ="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$RAIZ"

REMOTO="origin"
BRANCH="gh-pages"
DOMINIO="viscaino.dev"

falha() {
  echo "Erro: $*" >&2
  exit 1
}

pergunta() {
  local resposta
  read -r -p "$1 [s/N] " resposta
  [[ "$resposta" == "s" || "$resposta" == "S" ]]
}

# ---------- 0. estado do repositório ----------
HASH="$(git rev-parse --short HEAD)"
BRANCH_ATUAL="$(git rev-parse --abbrev-ref HEAD)"
echo "Publicando a partir de $BRANCH_ATUAL ($HASH)."
if [[ -n "$(git status --porcelain)" ]]; then
  echo "Aviso: há alterações não commitadas. O build vai incluir essas alterações, mas o commit de deploy vai citar $HASH."
  pergunta "Continuar mesmo assim?" || falha "cancelado."
fi

# ---------- 1. build ----------
echo "==> npm run build"
npm run build

# ---------- 2. CNAME ----------
[[ -f dist/CNAME ]] || falha "dist/CNAME não existe. Sem ele o GitHub Pages perde o domínio $DOMINIO."
grep -qx "$DOMINIO" dist/CNAME || falha "dist/CNAME não contém '$DOMINIO'."
[[ -f dist/index.html ]] || falha "dist/index.html não existe. O build falhou?"

# ---------- 3. worktree temporário da gh-pages ----------
TMP="$(mktemp -d "${TMPDIR:-/tmp}/publicar-viscaino.XXXXXX")"
limpar() {
  git worktree remove --force "$TMP" >/dev/null 2>&1 || true
  rm -rf "$TMP"
  git worktree prune
}
trap limpar EXIT

echo "==> git fetch $REMOTO $BRANCH"
if git fetch "$REMOTO" "$BRANCH"; then
  # Worktree "solto" (detached) em cima da gh-pages remota: não cria nem mexe em branch local.
  git worktree add --detach "$TMP" "$REMOTO/$BRANCH"
else
  echo "A branch $BRANCH não existe no remoto; vou criar do zero."
  git worktree add --detach "$TMP"
  git -C "$TMP" checkout --orphan "publicar-tmp-$$"
fi

# ---------- 4. troca o conteúdo pelo dist/ ----------
git -C "$TMP" rm -r -q --ignore-unmatch . >/dev/null
# Garante que não sobrou nada (arquivos não rastreados), mas preserva o .git do worktree.
find "$TMP" -mindepth 1 -maxdepth 1 ! -name .git -exec rm -rf {} +
cp -R dist/. "$TMP"/
touch "$TMP/.nojekyll"
git -C "$TMP" add -A

if git -C "$TMP" diff --cached --quiet; then
  echo "Nada mudou em relação ao que já está no ar. Nada a publicar."
  exit 0
fi

# ---------- 5. commit ----------
git -C "$TMP" commit -q -m "deploy: $HASH"

# ---------- 6. confirmação ----------
echo
echo "Resumo do que vai pro ar ($REMOTO/$BRANCH):"
git -C "$TMP" show --stat --format="%h %s" HEAD | tail -n 25
echo
echo "Isso publica em https://$DOMINIO. Só confirme com autorização do Lucas."
if pergunta "Dar push na $BRANCH agora?"; then
  git -C "$TMP" push "$REMOTO" "HEAD:refs/heads/$BRANCH"
  echo "Publicado. O GitHub Pages leva alguns minutos pra atualizar https://$DOMINIO."
else
  echo "Push cancelado. Nada foi enviado."
fi
