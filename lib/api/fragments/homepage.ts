export const homepageFragment = `
  fragment homepageFragment on homepage_homepage_Entry {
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
