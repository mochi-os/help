// Copyright © 2026 Mochisoft OÜ
// SPDX-License-Identifier: AGPL-3.0-only
// This file is part of Mochi, licensed under the GNU AGPL v3 with the
// Mochi Application Interface Exception - see license.txt and license-exception.md.
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useLingui } from '@lingui/react/macro'
import { DocumentPage, documentQuery } from '@mochi/web'

function PrivacyPage() {
  const navigate = useNavigate()
  const { t } = useLingui()
  return (
    <DocumentPage
      name='privacy'
      back={{ label: t`Help`, onFallback: () => void navigate({ to: '/' }) }}
    />
  )
}

export const Route = createFileRoute('/_authenticated/document/privacy')({
  // The document, asked for beside the route's code rather than once the page
  // has mounted. Not awaited: the page's query joins it.
  loader: ({ context }) => {
    void context.queryClient.prefetchQuery(documentQuery('privacy'))
  },
  component: PrivacyPage,
})
