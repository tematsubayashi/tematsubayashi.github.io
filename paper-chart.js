// Chart on the two home pages (index.qmd and japanese.qmd)
(function () {
  // To add a paper, add one line: [question 1-5, year, "" = peer-reviewed article, or "book" / "chapter" / "article" / "working paper" / "in progress", title]
  const papers = [
    [1, 2005, "", "Jichitaikibo to Jyumin no Seijisanka (City Size and Political Participation)"],
    [1, 2005, "chapter", "Voter Mobilization"],
    [1, 2009, "chapter", "Shakaigakuteki Moderu no Hatten (Development of Sociological Model)"],
    [1, 2011, "", "Racial Environment and Political Participation"],
    [1, 2012, "", "Distributive Politics and Voter Turnout"],
    [1, 2014, "", "Disability and Voting"],
    [1, 2014, "", "The Politics of Race and Voter ID Laws in the States: The Return of Jim Crow?"],
    [1, 2014, "article", "The Implications of Nonvoting in Japan"],
    [1, 2016, "", "Tohyo Kankyo to Tohyo Ritsu (Polling Stations and Voter Turnout)"],
    [1, 2018, "", "Kijituzen Touhyo Seido to Tohyoritsu (Early Voting and Voter Turnout)"],
    [1, 2021, "", "Income Inequality and Income Bias in Voter Turnout"],
    [1, 2021, "", "Age and Turnout in Aging Societies"],
    [1, 2023, "", "Senkyo no Hindo to Tohyoritsu (The Frequency of Elections and Voter Turnout)"],
    [1, 2023, "", "Jyakunenso wo Taisho toshita Firudojikken ni yoru Tohyokeihatsu no Kokakensho (Examining the effect of a Get-Out-The-Vote campaign on youth turnout by a field experiment)"],
    [1, 2023, "", "Senkyo Seido Kaikaku to Chiho Toshino Tohyouritusa no Shukusho (Consequences of Electoral Reform for Rural-Urban Differences in Voter Turnout)"],
    [1, 2023, "", "Now or Later?: The Inter-temporal Decision-Making of Electoral Participation"],
    [1, 2023, "book", "Nani ga Tohyoritsu wo Takameruka (What, if anything, can be done to increase voter turnout)"],
    [1, 2024, "article", "Tohyoritsu Teika no Gen'in to Sono Shohousen (The Causes of Declining Voter Turnout and Their Remedies)"],
    [1, 2025, "article", "Dare ga Tohyo Shiteirunoka (Who Votes in Japan?)"],
    [1, 2025, "chapter", "Partisanship and Turnout in the 2024 General Election"],
    [1, 2026, "", "Generational Replacement and Voter Turnout in Japan"],
    [1, 2026, "in progress", "Does the Changing Accessibility of Early and Election-day Voting Affect Voter Turnout?"],
    [1, 2026, "in progress", "Does Earlier Enfranchisement Reshape the Life-Cycle Profile of Youth Turnout? Evidence from Japan"],
    [2, 2009, "", "The Implications of Class, Race and Ethnicity for Political Networks"],
    [2, 2011, "", "Political Knowledge and the Use of Candidate Race as a Voting Cue"],
    [2, 2012, "", "Racial Diversity and Public Policy in the States"],
    [2, 2013, "", "The Determinants and Political Consequences of Latinos' Perceived Intra-Group Competition"],
    [2, 2013, "", "Latino Immigration and Representation in Local Politics"],
    [2, 2014, "", "Israeli Attitudes on Synagogue and State"],
    [2, 2015, "", "Social Protest and Policy Attitudes: The Case of the 2006 Immigrant Rallies"],
    [2, 2016, "", "Eres Amigo o Enemigo? Contextual Determinants of Latinos' Perceived Competition with African-Americans"],
    [2, 2022, "chapter", "The Inflow of Immigrants and natives' attitudes towards Immigration in Japan"],
    [2, 2025, "", "The Multidimensional Structure of Risk: How Dread and Controllability Shape Attitudes toward Artificial Intelligence"],
    [2, 2026, "", "From Olympic Gold to Government Approval?: Limited Evidence of Attribution Error from the 2024 Paris Games"],
    [2, 2026, "", "Do Shocks Divide or Unite? Evidence from the Netherlands"],
    [2, 2026, "", "Sanseito Shiji no Bunseki: Dare ga Shiji shi, Donokurai Anteiteki ka (Who Supports Sanseito, and How Stable Is That Support?)"],
    [2, 2026, "working paper", "Automated driving systems versus immigrant drivers as a solution to labor shortage"],
    [3, 2011, "article", "Senkyo Kenkyu niokeru Inga Suiron no Kenkyu Doukou (A Review on Causal Inferences in Electoral Studies)"],
    [3, 2012, "working paper", "Estimating the Causal Effect of Survey Modes"],
    [3, 2015, "", "Yoron Chosa no Kaitouritsu to Touhyoritsu no Suitei Gosa (Survey Response Rates and Estimation Errors in the Rates of Voter Turnout)"],
    [3, 2016, "chapter", "Survey Modes and Data Quality"],
    [3, 2016, "chapter", "No-opinion Options and Survey Responses"],
    [3, 2021, "book", "Seijigaku to Ingasuiron (Political Science and Causal Inference)"],
    [3, 2024, "article", "Senkyo Kenkyu to Jyukaiki Bunseki (Regression Analysis in Electoral Studies)"],
    [3, 2026, "", "Gendered Patterns of Political Knowledge in Japan"],
    [3, 2026, "in progress", "Correcting Nonresponse and Social Desirability Bias in Online Surveys"],
    [4, 2005, "", "Civic Engagement and Mass-Elite Policy Agenda Agreement in American Communities"],
    [4, 2007, "", "Population Size, Local Autonomy, and Support for the Political System"],
    [4, 2008, "", "Church Engagement, Religious Values, and Mass-Elite Policy Agenda Agreement in Local Communities"],
    [4, 2010, "", "Constitutions and Public Support for Welfare Policies"],
    [4, 2010, "", "Seshu Giin no Jisshou Bunseki (Empirical Analysis of Dynastic Legislators)"],
    [4, 2012, "", "Shichoson Gikai ni okeru Josei no Sannyu (Female Candidates and Municipal Elections in Japan)"],
    [4, 2013, "", "Do Politicians Shape Public Opinion?"],
    [4, 2014, "", "District Population Size and Candidates' Vote-Seeking Strategies: Evidence from Japan"],
    [4, 2015, "", "Dynastic Politicians: Theory and Evidence from Japan"],
    [4, 2016, "", "Business Cycle and the Entry of Third-party Candidates in the US State-level Elections"],
    [4, 2016, "", "Legislative Term Limits and Government Spending: Theory and Evidence from the United States"],
    [4, 2023, "chapter", "Josei Giin ga Fuereba Seiji ha Kawarunoka (Does politics change if there are more women politicians?)"],
    [4, 2024, "", "Intergovernmental Transfers as Magnets for Low-Income People"],
    [5, 2011, "", "The Effect of Government Suicide Prevention Programs on Suicide Rates"],
    [5, 2012, "", "Government Partisanship and Human Well-being"],
    [5, 2013, "", "Does the Installation of Blue Lights on Train Platforms Prevent Suicide?: A Before-and-After Observational Study from Japan"],
    [5, 2013, "", "Natural Disasters and Suicides: Evidence from Japan"],
    [5, 2013, "", "Fukushi Keizai Seisaku ga Jisatsu ni Ataeru Eikyo: Todoufuken reberu Deta no Bunseki (Welfare and Economic Policies and Suicide Rates: Analysis of Prefecture-level Data in Japan)"],
    [5, 2013, "book", "Jisatu no nai Shakai he"],
    [5, 2014, "", "Does the Installation of Blue Lights on Train Platforms Shift Suicide to another Station?: Evidence from Japan"],
    [5, 2014, "", "The Effects of Media Reports of Suicides by Well-Known Figures between 1989 and 2010 in Japan"],
    [5, 2014, "", "The Effect of Public Awareness Campaigns on Suicides: Evidence from Nagoya, Japan"],
    [5, 2015, "", "Relative Age in School and Suicide among Young Individuals in Japan: A Regression Discontinuity Approach"],
    [5, 2015, "", "The Effectiveness of Installing Physical Barriers for Preventing Railway Suicides and Accidents: Evidence from Japan"],
    [5, 2016, "", "School and Seasonality in Youth Suicide: Evidence from Japan"],
    [5, 2016, "", "Suicides and Accidents on Birthdays: Evidence from Japan"],
    [5, 2016, "", "The Effectiveness of Platform Screen Doors for the Prevention of Subway Suicides in South Korea"],
    [5, 2017, "", "Tweeting celebrity suicides: Users' reaction to prominent suicide deaths on Twitter and subsequent increases in actual suicides"],
    [5, 2017, "book", "Economic Analysis of Suicide Prevention"],
    [5, 2018, "", "Tracking the Werther effect on social media: Emotional responses to prominent suicide deaths on twitter and subsequent increases in suicide"],
    [5, 2018, "", "Diurnal variation in suicide timing by age and gender: Evidence from Japan across 41 years"],
    [5, 2018, "", "Minimum Legal Drinking Age and Youth Health: Evidence from Japan"],
    [5, 2019, "", "Higher Risk of Suicide on Milestone Birthdays: Evidence from Japan"],
    [5, 2019, "", "Suicide by persons with foreign background in Japan"],
    [5, 2019, "", "Age relative to school class peers and emotional well-being in 10-year-olds"],
    [5, 2020, "", "Government Spending, Recession, and Suicide: Evidence from Japan"],
    [5, 2020, "", "COVID-19 preventive behaviours among people with anxiety and depressive symptoms: Findings from Japan"],
    [5, 2020, "", "Loneliness and COVID-19 preventive behaviours among Japanese adults"],
    [5, 2020, "", "Mental health status of the general population in Japan during the COVID‐19 pandemic"],
    [5, 2021, "", "The Great East Japan Earthquake and suicide: The long-term consequences and underlying mechanisms"],
    [5, 2021, "", "Suicide and mental health during the COVID-19 pandemic in Japan"],
    [5, 2021, "", "Acute stress does not affect economic behavior in the experimental laboratory"],
    [5, 2021, "article", "COVID-19 ni yoru Keizai Kiki to Jisatsu"],
    [5, 2022, "", "Is suicide underreported? Evidence from Japan"],
    [5, 2022, "", "Economic crisis and mental health during the COVID-19 pandemic in Japan"],
    [5, 2024, "article", "Jyugyoin no Kenkojotai to Rodoiyoku: Chushokigyo ni okeru Kenkokeiei no Igi (Employee Health and Work Motivation: The Significance of Health Management in SMEs)"],
    [5, 2025, "", "The Light of Life: The Effects of Sunlight on Suicide"],
    [5, 2026, "", "Clouding the Mind? Assessing the Suicide Impacts of Solar Radiation Management in the United States"],
  ];
  const questions = [["Who votes?", "who-votes-and-who-does-not", "#00857a"], ["What divides citizens?", "what-divides-citizens-in-a-changing-society", "#a83a5b"], ["How can we study politics better?", "how-can-we-study-politics-better-from-surveys-to-causal-inference", "#b25a14"], ["Whom do politicians represent?", "whose-interests-do-politicians-represent", "#5b4b9a"], ["What prevents suicide and protects health?", "how-can-policy-prevent-suicide-and-protect-health", "#1f5fa8"]];
  // Labels on the Japanese page
  const ja = document.documentElement.lang === "ja";
  if (ja) ["誰が投票するのか", "何が市民を分けるのか", "政治をどう調べればよいか", "政治家は誰を代表するのか", "何が自殺を防ぎ、健康を守るのか"].forEach((s, i) => questions[i][0] = s);
  const kinds = { "": "査読論文", book: "著書", chapter: "分担執筆", article: "その他の論文", "working paper": "ワーキングペーパー", "in progress": "進行中" };

  // Each work is one stroke of 正, the tally used to count votes in Japan.
  const strokes = ["M3 4H21", "M12 4V20.5", "M12 12H19.5", "M6 11V20.5", "M1.5 20.5H22.5"];
  const first = 2005, span = 5, now = Math.max(...papers.map(p => p[1]));
  const periods = [];
  for (let y = first; y <= now; y += span) periods.push([y, Math.min(y + span - 1, now)]);
  const name = ([a, b]) => a === b ? String(a) : a + "–" + String(b).slice(2);
  const kind = p => ja ? kinds[p[2]] : p[2] === "article" ? "other article" : p[2];
  const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const tally = (list, cls) => {
    let out = "";
    for (let i = 0; i < list.length; i += 5)
      out += `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">` + list.slice(i, i + 5).map((p, k) => `<path d="${strokes[k]}"/>`).join("") + "</svg>";
    return out;
  };

  const box = document.getElementById("paper-chart");
  let html = `<div class="t-row t-head" aria-hidden="true"><span></span>${periods.map(p => `<span>${name(p)}</span>`).join("")}</div>`;
  questions.forEach(([label, anchor, color], q) => {
    html += `<div class="t-row" style="--c:${color}"><a class="t-q" href="research.html#${anchor}">${label}</a>`;
    periods.forEach((p, i) => {
      const list = papers.filter(w => w[0] === q + 1 && w[1] >= p[0] && w[1] <= p[1]);
      if (!list.length) { html += "<span></span>"; return; }
      const say = ja ? `${label}、${name(p)}年、${list.length}件の題名を見る` : `${label} ${name(p)}: show ${list.length} title${list.length > 1 ? "s" : ""}`;
      html += `<button type="button" aria-expanded="false" aria-label="${say}" data-q="${q}" data-i="${i}">${tally(list.filter(w => !w[2]), "bold")}${tally(list.filter(w => w[2]), "thin")}</button>`;
    });
    html += "</div>";
  });
  box.innerHTML = html;

  // Choosing a tally opens the titles under its row
  box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const open = b.getAttribute("aria-expanded") === "true";
    box.querySelectorAll("button").forEach(x => x.setAttribute("aria-expanded", "false"));
    const old = box.querySelector(".t-list"); if (old) old.remove();
    if (open) return;
    b.setAttribute("aria-expanded", "true");
    const q = +b.dataset.q, p = periods[b.dataset.i];
    const list = papers.filter(w => w[0] === q + 1 && w[1] >= p[0] && w[1] <= p[1]).sort((m, n) => n[1] - m[1]);
    const d = document.createElement("div");
    d.className = "t-list"; d.style.setProperty("--c", questions[q][2]);
    d.innerHTML = "<ul>" + list.map(w => `<li><span>${w[1]}</span><span>${esc(w[3])}${w[2] ? ` <small>${kind(w)}</small>` : ""}</span></li>`).join("") + "</ul>";
    b.closest(".t-row").after(d);
  });
})();
