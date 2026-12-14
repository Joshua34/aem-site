# Research Content

In Google Docs, create a one-column, two-row table in its own section.

| Research Content |
| --- |
| article/p0-control |

Use one of the following fixture IDs. Name the document for its profile, then
preview it in Sidekick. For example, the document for `product/p1-single` can
live at `/research/product/p1-single`.

| Page type | Control | Single target | Multiple targets | Nested targets |
| --- | --- | --- | --- | --- |
| Article | [article/p0-control](fixtures/article/p0-control.html) | [article/p1-single](fixtures/article/p1-single.html) | [article/p2-multiple](fixtures/article/p2-multiple.html) | [article/p3-nested](fixtures/article/p3-nested.html) |
| Product detail | [product/p0-control](fixtures/product/p0-control.html) | [product/p1-single](fixtures/product/p1-single.html) | [product/p2-multiple](fixtures/product/p2-multiple.html) | [product/p3-nested](fixtures/product/p3-nested.html) |
| Product listing | [category/p0-control](fixtures/category/p0-control.html) | [category/p1-single](fixtures/category/p1-single.html) | [category/p2-multiple](fixtures/category/p2-multiple.html) | [category/p3-nested](fixtures/category/p3-nested.html) |

The block loads the fixture's `main` and lets EDS decorate the sections, Hero,
Cards, and Columns. The HTML snapshots preserve content and media references
from the previewed `aem-project` documents. Section IDs and nested markers follow
the predefined fixture manifest. The images resolve against the source preview
domain.

## Edge experiment origin

Fetch the snapshot itself at
`/blocks/research-content/fixtures/{type}/{profile}.html` when the Worker needs
markup containing `data-test-id` and `data-requester-elide`. An authored
`Research Content` wrapper delivers only the block reference in its initial
response. Use the same snapshot URL as the upstream source for both the control
and transformed response, and keep its code revision and media origin fixed
across runs.
