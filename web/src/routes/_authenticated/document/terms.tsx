// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useLingui } from '@lingui/react/macro'
import { DocumentPage, documentQuery } from '@mochi/web'

function TermsPage() {
  const navigate = useNavigate()
  const { t } = useLingui()
  return (
    <DocumentPage
      name='terms'
      back={{ label: t`Help`, onFallback: () => void navigate({ to: '/' }) }}
    />
  )
}

export const Route = createFileRoute('/_authenticated/document/terms')({
  // The document, asked for beside the route's code rather than once the page
  // has mounted. Not awaited: the page's query joins it.
  loader: ({ context }) => {
    void context.queryClient.prefetchQuery(documentQuery('terms'))
  },
  component: TermsPage,
})
