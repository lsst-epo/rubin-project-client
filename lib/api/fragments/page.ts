export const pageFragment = `
  fragment pageFragment on pages_pages_Entry {
    __typename
    id
    title
    uri
    sectionHandle
    typeHandle
    contentBlocks {
      ...allPageBlocksFragment
    }
  }
`;
