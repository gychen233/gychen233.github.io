---
title: 'A note on writing in two languages'
description: 'English prose with a short passage in 简体中文 and 繁體中文.'
date: '2025-05-08'
sample: true
---

I write in English most of the time. When a passage reads more naturally in Chinese, it can sit in the same article.

<p lang="zh-Hans">这是一段简体中文示例。正文、标题、引用和代码注释都可以直接写中文。</p>

<p lang="zh-Hant">這是一段繁體中文範例，也可以和英文放在同一篇文章裡。</p>

For an article written entirely in Chinese, set `lang: zh-Hans` or `lang: zh-Hant` in its Markdown frontmatter so assistive technology can pronounce it appropriately.

## Mathematical notation

Inline math stays in the sentence: the vector $\mathbf{x} \in \mathbb{R}^n$ has Euclidean norm $\lVert\mathbf{x}\rVert_2$.

Display math can include aligned equations, matrices, and equation numbers:

$$
\begin{aligned}
A &= \begin{bmatrix}1 & 2 \\ 3 & 4\end{bmatrix}, \\
\det(A) &= 1 \cdot 4 - 2 \cdot 3 = -2.
\end{aligned}
\tag{1}
$$

Piecewise functions work the same way:

$$
f(x)=
\begin{cases}
x^2 & x \ge 0,\\
0 & x < 0.
\end{cases}
$$

| Notation | Meaning |
| --- | --- |
| $\det(A)$ | Determinant of a square matrix |
| $\lVert\mathbf{x}\rVert_2$ | Euclidean norm of a vector |

The determinant example above also has a short numerical equivalent.[^code]

```js
const determinant = (a, b, c, d) => a * d - b * c;
```

[^code]: This expression applies to a two-by-two matrix.
