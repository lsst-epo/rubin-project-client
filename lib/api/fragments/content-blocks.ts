export const allPageBlocksFragment = `
  fragment allPageBlocksFragment on contentBlocks_MatrixField {
    ... on contentBlocks_text_BlockType {
      id
      typeHandle
      text
    }
  }
`;
