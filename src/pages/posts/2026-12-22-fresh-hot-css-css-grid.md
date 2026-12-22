---
layout: ../../layouts/FreshHotCss.astro
title: 'Fresh Hot CSS: CSS Grid'
pubDate: 2026-12-22T13:30:00
draft: false
rssOnly: false
style: ""
---

You've probably used `display: flex` to be able to easily make a grid of items, or align things within a container. While `display: flex` is a one-dimensional way of doing sizing for child elements, `display: grid` allows you to have a two-dimensional adjustment. You define a series of rows and columns that allow you to have them be sized based on the parent's , or overlap, or whatever it is that you want.

<!-- break -->

Now let's look at a classic layout example. We have a layout that looks like this:

![grid layout example](/img/2026-12/grid-example-design.png)

As you can see in this example, we have a header at the top of the layout, an aside on the left with a nav bar-style appearance, our content that's off to the right, and then a footer at the bottom.

To do that in Bootstrap, or with our example, here's the classic Bootstrap example.

<iframe height="300" style="width: 100%;" scrolling="no" title="Bootstrap basic layout" src="https://codepen.io/fimion/embed/poZyxLx?default-tab=result&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/fimion/pen/poZyxLx">
  Bootstrap basic layout</a> by Alex Riviere (<a href="https://codepen.io/fimion">@fimion</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

If we look at the HTML for it, you can see we have a header, we have a container, we then have a row, we then have a sidebar that is going to be the correct size based on where we are, and we have another content area, which is our main. Then we have our footer, right? There's a lot of classes involved with this, and some of them aren't related, but there's a lot of structure involved with divs and nesting in order to get this all to lay out correctly.

Here's our grid example that does the same thing:

<iframe height="300" style="width: 100%;" scrolling="no" title="Grid basic layout" src="https://codepen.io/fimion/embed/MWByPxR?default-tab=result&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/fimion/pen/MWByPxR">
  Grid basic layout</a> by Alex Riviere (<a href="https://codepen.io/fimion">@fimion</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

You can see our HTML is a lot simpler. We have just a header, an aside, a main, and a footer. Grid allows you to define where something goes by its name.

If we look at the CSS for this, you can see we have our `grid-template-areas` where we define our header as being at the top, an aside, a main, and a footer. For each of those sections, we assign a grid area:

- Our header gets `grid-area: header`.
- Our aside gets `grid-area: aside`.
- Our main gets `grid-area: main`.
- Our footer gets `grid-area: footer`.

If I were to move this HTML around so that they were in a different order, they would still always display in this same configuration. This is a very powerful tool. It allows you to do a lot of stuff very quickly and easily.


### Examples

If we take all of that into consideration, here are some other fun things you can do:

#### Bar Charts

<iframe height="300" style="width: 100%;" scrolling="no" title="Bar chart in CSS grid + variables" src="https://codepen.io/miriamsuzanne/embed/wqzVWX?default-tab=result&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/miriamsuzanne/pen/wqzVWX">
  Bar chart in CSS grid + variables</a> by Miriam Suzanne (<a href="https://codepen.io/miriamsuzanne">@miriamsuzanne</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

*Source: <a href="https://codepen.io/miriamsuzanne/pen/wqzVWX">
  Bar chart in CSS grid + variables</a> by Miriam Suzanne (<a href="https://codepen.io/miriamsuzanne">@miriamsuzanne</a>)*

You can now do bar charts with Grid super easily. This is just a definition list, right? It's a `dl` with a bunch of `dt`s and `dd`s that have various values on them, and they will display based on that and show off percentage-wise.

#### Modern Art

<iframe height="300" style="width: 100%;" scrolling="no" title="Mondrian Art in CSS Grid" src="https://codepen.io/jensimmons/embed/aNjXLz?default-tab=result&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/jensimmons/pen/aNjXLz">
  Mondrian Art in CSS Grid</a> by Jen Simmons (<a href="https://codepen.io/jensimmons">@jensimmons</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

*Source: <a href="https://codepen.io/jensimmons/pen/aNjXLz">
Mondrian Art in CSS Grid</a> by Jen Simmons (<a href="https://codepen.io/jensimmons">@jensimmons</a>)*

You can also do various styles, like Mondrian art. Jen Simmons has made an excellent example of Mondrian art over in CodePen. I love this example.

#### Center a `div`

<iframe height="300" style="width: 100%;" scrolling="no" title="centering something" src="https://codepen.io/fimion/embed/PoBJpoM?default-tab=css%2Cresult&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/fimion/pen/PoBJpoM">
  centering something</a> by Alex Riviere (<a href="https://codepen.io/fimion">@fimion</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

You can also now center things. If anybody ever says, "Oh, it's so difficult to center a `div` in CSS. It takes forever," no, it's two lines. It's two lines now. You put `display: grid` and then `place-content: center`. Boom, you now have things centered. That's it. That's all that you have to do. It is not difficult. Quit making that joke.

#### Position without using `absolute`

<iframe height="300" style="width: 100%;" scrolling="no" title="CSS Grid - Overlaping Squares" src="https://codepen.io/fimion/embed/NPrbwWq?default-tab=css%2Cresult&theme-id=39521" frameborder="no" loading="lazy" allowtransparency="true">
  See the Pen <a href="https://codepen.io/fimion/pen/NPrbwWq">
  CSS Grid - Overlaping Squares</a> by Alex Riviere (<a href="https://codepen.io/fimion">@fimion</a>)
  on <a href="https://codepen.io">CodePen</a>.
</iframe>

You can also overlay things. You can see here I have a grid where I just have each box overlaying on top of each other. I'm not having to use absolute positioning. I'm not having to use any sort of weird tricks. You can, theoretically, make this be very, very responsive and nice. CSS Grid is very powerful, and I highly recommend that you use it.


### Browser Support

<baseline-status featureId="grid"></baseline-status>

Support-wise, it is widely available, and it's been available since October 2017. You should absolutely be using this. I have a whole other article about how [you should be using `display: grid` instead of flex.](https://alex.party/posts/2025-03-23-grid-first-flex-third/)

### More Information

- MDN: [https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout/Grids)
- CSS-Tricks: [https://css-tricks.com/snippets/css/complete-guide-grid/](https://css-tricks.com/snippets/css/complete-guide-grid/)
- Grid By Example: [https://gridbyexample.com/](https://gridbyexample.com/)
- Layout Breakouts with CSS Grid: [https://ryanmulligan.dev/blog/layout-breakouts/](https://ryanmulligan.dev/blog/layout-breakouts/)

