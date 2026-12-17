import type { VFile } from 'vfile';

interface MdastNode {
  type: string;
  name?: string;
  value?: string;
  attributes?: Array<{
    type: 'mdxJsxAttribute';
    name: string;
    value: string | null;
  }>;
  children?: MdastNode[];
}

const SKIP_TYPES = new Set([
  'code',
  'inlineCode',
  'heading',
  'yaml',
  'toml',
  'mdxjsEsm',
  'mdxFlowExpression',
  'mdxTextExpression',
]);

function isBrNode(node: MdastNode): boolean {
  if (node.type === 'break') return true;
  if (node.type === 'mdxJsxTextElement' && node.name === 'br') return true;
  if (node.type === 'html' && typeof node.value === 'string') {
    return /^<br\s*\/?>$/i.test(node.value.trim());
  }
  return false;
}

function hasContent(nodes: MdastNode[]): boolean {
  return nodes.some((n) => {
    if (n.type === 'text') return Boolean(n.value && n.value.trim().length > 0);
    return true;
  });
}

function trimEdgeText(nodes: MdastNode[]): MdastNode[] {
  const result = nodes.map((n) => ({ ...n }));
  while (
    result.length > 0 &&
    result[0].type === 'text' &&
    (!result[0].value || result[0].value.trim() === '')
  ) {
    result.shift();
  }
  while (result.length > 0) {
    const tail = result[result.length - 1];
    if (tail && tail.type === 'text' && (!tail.value || tail.value.trim() === '')) {
      result.pop();
    } else {
      break;
    }
  }
  if (result.length > 0 && result[0].type === 'text' && result[0].value) {
    result[0].value = result[0].value.replace(/^\s+/, '');
  }
  const last = result[result.length - 1];
  if (last && last.type === 'text' && last.value) {
    last.value = last.value.replace(/\s+$/, '');
  }
  return result;
}

function makeSpan(
  attrs: Record<string, string>,
  children: MdastNode[],
): MdastNode {
  return {
    type: 'mdxJsxTextElement',
    name: 'span',
    attributes: Object.entries(attrs).map(([name, value]) => ({
      type: 'mdxJsxAttribute' as const,
      name,
      value,
    })),
    children,
  };
}

function transformPairContainer(node: MdastNode): void {
  if (!node.children || node.children.length === 0) return;

  const brIndex = node.children.findIndex(isBrNode);
  if (brIndex === -1) return;

  const enChildren = trimEdgeText(node.children.slice(0, brIndex));
  const viChildren = trimEdgeText(node.children.slice(brIndex + 1));

  if (!hasContent(enChildren) || !hasContent(viChildren)) return;

  const enSpan = makeSpan({ 'data-lang': 'en' }, enChildren);
  const viSpan = makeSpan({ 'data-lang': 'vi' }, viChildren);
  const pairSpan = makeSpan({ 'data-bilingual-pair': 'true' }, [
    enSpan,
    viSpan,
  ]);

  node.children = [pairSpan];
}

function walk(node: MdastNode): void {
  if (SKIP_TYPES.has(node.type)) return;

  if (node.type === 'paragraph' || node.type === 'tableCell') {
    transformPairContainer(node);
    return;
  }

  if (Array.isArray(node.children)) {
    for (const child of node.children) {
      walk(child);
    }
  }
}

export function remarkBilingual() {
  return (tree: MdastNode, file: VFile) => {
    const frontmatter = (
      file.data as { frontmatter?: Record<string, unknown> } | undefined
    )?.frontmatter;

    if (frontmatter?.bilingual !== true) return;
    walk(tree);
  };
}
