---
layout: post
title:  "Mathematical Reflections, before and after AI"
date:   2026-12-28 18:00:00 +0100
categories: math
description: "What AI did to the problem-solving magazine I loved in high school: more solvers, different solutions, and one thing the numbers can't show."
---
<style>
.mr-formula { text-align: center; font-family: Georgia, "Times New Roman", serif; font-size: 1.15em; }
.mr-chart { margin: 30px 0; }
.mr-chart img, .mr-chart svg { display: block; width: 100%; height: auto; }
.mr-tip { position: fixed; z-index: 10; padding: 6px 10px; border-radius: 4px; background: #111; color: #fff; font-size: 13px; line-height: 1.4; pointer-events: none; max-width: calc(100vw - 36px); }
.mr-tip strong { display: block; }
.mr-chart figcaption { margin-top: 10px; color: #666; font-size: 14px; line-height: 1.45; }
</style>

## Stuck on one inequality

It was the winter of 2014. I was sitting in my dorm and had just downloaded the new issue of one of my favorite math magazines. I skimmed through the problems. Some of them were very interesting and I wanted to tackle all of them. Geometry was never my favorite or my strong side, so I would probably skip those. I would definitely try all of the juniors and maybe some of the seniors. I wasn't sure I should waste effort on the olympiad ones.

OK, let me at least read them. There was a functional equation and two inequalities that I should give a try. I would check them for small cases first and see what interesting points I could get out of them. Then I would go out to play football with my friends, go to school the next day and sleep through the boring geography class. Every once in a while my brain would wander off and think about those problems. One inequality was especially interesting, and simple enough to state. Let a, b, c, d be nonnegative real numbers such that

<p class="mr-formula"><i>a</i><sup>3</sup> + <i>b</i><sup>3</sup> + <i>c</i><sup>3</sup> + <i>d</i><sup>3</sup> + <i>abcd</i> = 5</p>

Prove that

<p class="mr-formula"><i>abc</i> + <i>bcd</i> + <i>cda</i> + <i>dab</i> &minus; <i>abcd</i> &le; 3</p>

If everything is 1, you can see the equality. But how do you prove it for any a, b, c, d? I went through all the types of inequalities I knew. AM-GM maybe? Oh, Cauchy, in all of its forms? Nothing worked. Once I got to my laptop and an internet connection, I would download those inequality books with a lot of problems, and look for anything familiar or some inspiration.

Days went by and nothing turned up. OK, let's take a step back, mix up the variables and group the same powers together. The more transformations I got, the more work I had. A few more claims and lemmas, and I had a proof. I gathered everything back together, wrote it up nicely in LaTeX, added the other problems I had solved, and sent it all to the magazine.

That was problem O324, one of the olympiad problems I wasn't sure I should waste effort on. When the solutions came out, my name was there under "Also solved by", next to three others.

This was a typical experience for me in high school, and my favorite way of spending my days.

## The magazine

The magazine is called [Mathematical Reflections](https://www.awesomemath.org/mathematical-reflections/). It is free, it is online, and it has six issues a year. Each issue has an article or two on interesting topics in mathematics, a problem column, and solutions to the previous problems.

There are 24 problems, six in each category: junior, senior, undergraduate and olympiad. It was never clear to me what exactly separates them. Some of the junior problems were complex enough that I could imagine them at a real olympiad. The people who propose them are often well known in the problem-solving world.

You usually get around two months to send in your solutions. Some are printed in the next issue, and everyone else who solved a problem correctly is listed by name.

## What it gave me

I was a mathlete, interested in the beauty of mathematics, and I loved problem solving. I mostly studied from textbooks, old competition problems and math forums. I liked Titu Andreescu's books, and I remember that searching for him led me to Mathematical Reflections, the magazine he founded.

The way I usually studied was to take a problem and try it for a few minutes. If nothing came up I would try some more, then some more, and after an hour I would look at the solution in the back. Once I knew I had tried everything, I would read only the beginning. A lot of times it looked the same as what I had. Maybe I got one new hint, and I continued with it as if the problem were new.

Those were very short loops of struggle. They rarely had me thinking about one specific problem while taking a shower or playing football.

The magazine was different. I had time, and the problems were good, and I knew their solutions were not online. That was a blessing. It sharpened my problem solving, and not just my math techniques, because I had to wrestle with the problems for days. That takes dedication, focus, and building a mental model of the problem in your head.

## More solvers, not fewer

I have since left math and don't get to enjoy the art of problem solving much. Every once in a while I check whether my brain can still pick up these kinds of problems. Unfortunately, if a problem is complex enough, most of the time I'm lost.

The models went the other way. When I tried them on olympiad problems in 2023, they were very bad and made weird mistakes. Then they learned to reason. In July 2025 a Google DeepMind model [reached the gold-medal standard](https://deepmind.google/blog/advanced-version-of-gemini-with-deep-think-officially-achieves-gold-medal-standard-at-the-international-mathematical-olympiad/) at the International Mathematical Olympiad, solving five of the six problems. This September OpenAI claimed a solution to Navier-Stokes, one of the seven [Millennium Prize Problems](https://en.wikipedia.org/wiki/Millennium_Prize_Problems). The institute behind the prize says it has [apparently been settled](https://www.claymath.org/news/navier-stokes-announcement/), though it has not awarded the prize.

I wanted to see for myself, so I gave frontier models the olympiad problems from Issue 6 of 2026, all six of them. The models were Claude Opus 5.6 and GPT-6.3 Astra. Both solved all six with no trouble at all, most of the time in a matter of seconds. Checking them took me longer: the proofs tend to be rather lengthy, and I needed a bit of time to verify that they were correct.

The magazine still works the way I remember it, and its main and submission pages say nothing about AI. So what are its readers doing now? With Claude's help, I counted every solver named in the 36 issues from late 2020 to Issue 5 of 2026.[^1]

You might expect fewer people to send in solutions, now that AI can solve the problems in seconds. The opposite happened: the lists of solvers got longer.

<figure class="mr-chart">
<picture>
<source media="(max-width: 600px)" srcset="/assets/math-reflections/solvers-per-problem-small.svg">
<img src="/assets/math-reflections/solvers-per-problem.svg" width="740" height="383" alt="Bar chart of average named solvers per problem for 36 issues. Issues before ChatGPT average 5.7 and peak at 7.5. Every issue since early 2025 has at least 7.6, and the latest has 13.6.">
</picture>
<figcaption>Counted from the solution files on awesomemath.org, Issue 6 of 2020 to Issue 5 of 2026, 24 problems per issue. Markers: ChatGPT released November 2022, first reasoning model September 2024, olympiad gold July 2025.</figcaption>
</figure>

Before ChatGPT, a problem had 5.7 named solvers on average. In the last eight issues it had about 10. It did not happen right after ChatGPT came out, and early 2024 was even one of the quietest stretches. The steady growth starts in 2025.

<figure class="mr-chart">
<picture>
<source media="(max-width: 600px)" srcset="/assets/math-reflections/solvers-by-level-small.svg">
<img src="/assets/math-reflections/solvers-by-level.svg" width="740" height="315" alt="Bar chart of average named solvers per problem by level, before ChatGPT and in the last eight issues. Junior 9.2 to 17.3, senior 5.8 to 9.3, undergraduate 4.8 to 8.3, olympiad 3.2 to 5.4.">
</picture>
<figcaption>Same solution files. Before: Issue 6 of 2020 to Issue 5 of 2022. Recent: Issue 4 of 2025 to Issue 5 of 2026.</figcaption>
</figure>

Hard problems also rarely end up with just one solver or none now. Before ChatGPT, 32% of the olympiad problems had at most one named solver. In the last eight issues it was 8%.

The easy explanation is that everybody is using AI. But some of the new names come from two math circles and a school that joined in recent years. And newcomers don't start stronger than before: 22% solve an olympiad problem in their first issue, against 24% before ChatGPT. My guess is that AI explains part of the rise, but I can't say how much.

## The solutions changed too

The bigger change may be in what the solutions look like. A classical geometry solution is synthetic: you draw the right line or circle, and suddenly you see it. These used to be two thirds of the published geometry solutions. Now they are about one third, and the rest is trigonometry, coordinates, vectors and complex numbers.[^2]

<figure class="mr-chart">
<picture>
<source media="(max-width: 600px)" srcset="/assets/math-reflections/geometry-methods-small.svg">
<img src="/assets/math-reflections/geometry-methods.svg" width="740" height="285" alt="Stacked bar chart of published geometry solutions by method. Synthetic solutions go from 67% before ChatGPT to 50%, 31% and then 35% in the latest period.">
</picture>
<figcaption>145 published solutions to geometry problems, sorted by method by Claude. Pure triangle inequalities are left out.</figcaption>
</figure>

In those methods you can often calculate your way to the end without ever finding the trick. That may suit a model. It also suits a student like me, who was never strong in geometry. The samples are small, with 49 solutions before ChatGPT and 40 in the last eight issues, so I would treat this as a hint and not as proof.

Geometry has also lost ground with readers. Before ChatGPT it drew about as many solvers as other problems of the same level. Now it draws 29% fewer.

The good news is that there is more to read. 66% of the problems now have more than one published solution, up from 16%. So a student can often compare two different ways into the same problem. Solutions are also longer: the typical first one went from 39 to 56 words, not counting formulas.

## What the numbers can't show

None of this clearly shows the effect of AI, and I don't want to insinuate anything about how kids approach the problems nowadays. The magazine doesn't say who used AI, or whether it rejects solutions that look AI-written. It prints only correct solvers, so nobody knows how many people tried and failed. The editors choose which solutions to publish. And I didn't look at other things that matter, like how popular the magazine or the math community around it has become.

My numbers also start in late 2020, so I can't compare today with my own time in 2014.

Most of all, they can't show time. A name on the list looks the same after five days of thinking as after five minutes.

How students use AI to prepare for olympiads deserves a real survey, with the people who lead this field and with the students who spend countless hours deep in their papers.

## Are the days of thinking still there?

For me the benefit was never the solution. It was the days of thinking.

With textbooks, the answer was always in the back of the book. What made the magazine special was that it had no back of the book. The solutions came out only after the deadline, so all you could do was keep thinking. AI has now put a back of the book behind almost every problem.

That doesn't have to be bad. I used solutions too, one hint at a time, and a model can give you one hint and stop. What matters is what you ask it for. In [a study of nearly 1,000 high school students](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education) in Turkey, those who practiced math with a plain chatbot did 48% better while they had it and 17% worse on the exam without it, both compared with students who never had AI. Students whose AI tutor gave hints instead of answers did about as well on the exam as that group. That was school math, not two months with an olympiad problem, but it fits what I remember.

I think there was some grace in not having the answer. It helped my brain learn what is possible and what is not, and what was really my own effort. I wonder how different the dopamine is when the answer comes in seconds.

Maybe solving these problems by hand is not what the young generation needs, and being able to prompt the models is enough. I definitely see solving math as an art, but I'm not sure that is a valid case for it.

Still, I think the days of thinking are there for a young reader today. The difference is that the magazine used to give them to you, and now you have to choose them. So if you are in high school, download the current issue and pick one problem. Leave the model closed and take the problem with you to football and to geography class. If after a week you still have nothing, keep going. The solutions will come out with the next issue, within about two months.

<script src="/assets/math-reflections/charts.js" defer></script>

[^1]: Claude counted the solvers from the magazine's solution files, and helped me draft this post from my own notes.
[^2]: Claude sorted the geometry solutions by method.
