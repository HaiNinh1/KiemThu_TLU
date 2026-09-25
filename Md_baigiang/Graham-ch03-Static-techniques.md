# Graham et al. — Foundations of Software Testing (ISTQB Certification) — Chương 3: Static techniques

> Nguồn: `Foundations of software testing - ISTQB Certification.pdf` — trang 59–77 (PDF 207 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.59 -->

#### CHAPTER THREE

#### Static techniques

### S tatic test techniques provide a powerful way to improve the quality and productivity of software development. This chapter describes static test techniques, including reviews, and provides an overview of how they are conducted. The fundamental objective of static testing is to improve the quality of software work products by assisting engineers to recognize and fix their own defects early in the software development process. While static testing techniques will not solve all the problems, they are enormously effective. Static techniques can improve both quality and productivity by impressive factors.
Static testing is not magic and it should not be considered a replacement for dynamic testing, but all software organizations should consider using reviews in all major aspects of their work including requirements, design, implementation, testing, and maintenance. Static analysis tools implement automated checks, e.g. on code.

#### 3.1 REVIEWS AND THE TEST PROCESS

#### 1 Recognize software work products that can be examined by different

#### static techniques. (Kl)

#### 2 Describe the importance and value of considering static techniques for

#### the assessment of software work products. (K2)

#### 3 Explain the difference between static and dynamic techniques. (K2)
In Chapter 1, several testing terms were presented. Also testing itself was defined. The latter definition is repeated here as a means for explaining the two major types of testing.
The definition of testing outlines objectives that relate to evaluation, revealing defects and quality. As indicated in the definition two approaches can be used to achieve these objectives, static testing and dynamic testing.
With dynamic testing methods, software is executed using a set of input values and its output is then examined and compared to what is expected. During static testing, software work products are examined manually, or with a set of tools, but not executed. As a consequence, dynamic testing can only be applied to software code. Dynamic execution is applied as a technique to detect

<!-- p.60 -->
- defects and to determine quality attributes of the code. This testing option is not applicable for the majority of the software work products. Among the ques- tions that arise are: How can we evaluate or analyze a requirements document, a design document, a test plan, or a user manual? How can we effectively pre- examine the source code before execution? One powerful technique that can be used is static testing, e.g. reviews. In principle all software work products can be tested using review techniques.
- Dynamic testing and static testing are complementary methods, as they tend to find different types of defects effectively and efficiently. Types of defects that are easier to find during static testing are: deviations from standards, missing requirements, design defects, non-maintainable code and inconsistent interface specifications. Note that in contrast to dynamic testing, static testing finds defects rather than failures.
- In addition to finding defects, the objectives of reviews are often also informational, communicational and educational, whereby participants learn about the content of software work products to help them understand the role of their own work and to plan for future stages of development.
- Reviews often represent project milestones, and support the establishment of a baseline for a software product. The type and quantity of defects found during reviews can also help testers focus their testing and select effective classes of tests. In some cases customers/users attend the review meeting and provide feedback to the development team, so reviews are also a means of customer/user communication.
- Studies have shown that as a result of reviews, a significant increase in pro- ductivity and product quality can be achieved [Gilb and Graham, 1993], [van
- Veenendaal, 1999]. Reducing the number of defects early in the product life cycle also means that less time has to be spent on testing and maintenance. To summarize, the use of static testing, e.g. reviews, on software work products has various advantages:
- Since static testing can start early in the life cycle, early feedback on quality issues can be established, e.g. an early validation of user requirements and not just late in the life cycle during acceptance testing.
- By detecting defects at an early stage, rework costs are most often relatively low and thus a relatively cheap improvement of the quality of software prod ucts can be achieved.
- Since rework effort is substantially reduced, development productivity figures are likely to increase.
- The evaluation by a team has the additional advantage that there is an exchange of information between the participants.
- Static tests contribute to an increased awareness of quality issues.
- In conclusion, static testing is a very suitable method for improving the quality of software work products. This applies primarily to the assessed products themselves, but it is also important that the quality improvement is not achieved once but has a more structural character. The feedback from the static testing process to the development process allows for process improvement, which supports the avoidance of similar errors being made in the future.

<!-- p.61 -->

#### 3,2 REVIEW PROCESS

#### 1 Recall the phases, roles and responsibilities of a typical

#### formal review.

#### (Kl)

#### 2 Explain the differences between different types of review:

#### informal

#### review, technical review, walkthrough and inspection. (K2)

#### 3 Explain the factors for successful performance of reviews.

#### (K2)
Reviews vary from very informal to formal (i.e. well structured and regulated).
Although inspection is perhaps the most documented and formal review technique, it is certainly not the only one. The formality of a review process is related to factors such as the maturity of the development process, any legal or regulatory requirements or the need for an audit trail. In practice the informal review is perhaps the most common type of review. Informal reviews are applied at various times during the early stages in the life cycle of a document.
A two-person team can conduct an informal review, as the author can ask a colleague to review a document or code. In later stages these reviews often involve more people and a meeting. This normally involves peers of the author, who try to find defects in the document under review and discuss these defects in a review meeting. The goal is to help the author and to improve the quality of the document. Informal reviews come in various shapes and forms, but all have one characteristic in common - they are not documented.

#### 3.2.1 Phases of a formal review
In contrast to informal reviews, formal reviews follow a formal process. A typical formal review process consists of six main steps:
1 Planning
2 Kick-off
3 Preparation
4 Review meeting
5 Rework
6 Follow-up.
Planning
The review process for a particular review begins with a 'request for review' by the author to the moderator (or inspection leader). A moderator is often assigned to take care of the scheduling (dates, time, place and invitation) of the review. On a project level, the project planning needs to allow time for review and rework activities, thus providing engineers with time to thoroughly participate in reviews.
For more formal reviews, e.g. inspections, the moderator always performs an entry check and defines at this stage formal exit criteria. The entry check is

<!-- p.62 -->
- carried out to ensure that the reviewers' time is not wasted on a document that is not ready for review. A document containing too many obvious mistakes is clearly not ready to enter a formal review process and it could even be very harmful to the review process. It would possibly de-motivate both reviewers and the author. Also, the review is most likely not effective because the numerous obvious and minor defects will conceal the major defects.
- Although more and other entry criteria can be applied, the following can be regarded as the minimum set for performing the entry check:
- A short check of a product sample by the moderator (or expert) does not reveal a large number of major defects. For example, after 30 minutes of checking, no more than 3 major defects are found on a single page or fewer than 10 major defects in total in a set of 5 pages.
- The document to be reviewed is available with line numbers.
- The document has been cleaned up by running any automated checks that apply.
- References needed for the inspection are stable and available.
- The document author is prepared to join the review team and feels confident with the quality of the document.
- If the document passes the entry check, the moderator and author decide which part of the document to review. Because the human mind can com- prehend a limited set of pages at one time, the number should not be too high. The maximum number of pages depends, among other things, on the objective, review type and document type and should be derived from prac- tical experiences within the organization. For a review, the maximum size is usually between 10 and 20 pages. In formal inspection, only a page or two may be looked at in depth in order to find the most serious defects that are not obvious.
- After the document size has been set and the pages to be checked have been selected, the moderator determines, in co-operation with the author, the com- position of the review team. The team normally consists of four to six partici- pants, including moderator and author. To improve the effectiveness of the review, different roles are assigned to each of the participants. These roles help the reviewers focus on particular types of defects during checking. This reduces the chance of different reviewers finding the same defects. The moderator assigns the roles to the reviewers.
- Figure 3.1 shows the different roles within a review. The roles represent views of the document under review.
- Within reviews the following focuses can be identified:
- focus on higher-level documents, e.g. does the design comply to the requirements;
- focus on standards, e.g. internal consistency, clarity, naming conventions, templates;
- focus on related documents at the same level, e.g. interfaces between soft ware functions;
- focus on usage, e.g. for testability or maintainability.

<!-- p.63 -->
The author may raise additional specific roles and questions that have to be addressed. The moderator has the option to also fulfil a role, alongside the task of being a review leader. Checking the document improves the moderator's ability to lead the meeting, because it ensures better understanding. Furthermore, it improves the review efficiency because the moderator replaces an engineer that would otherwise have to check the document and attend the meeting. It is recommended that the moderator take the role of checking compliance to standards, since this tends to be a highly objective role, which leads to less discussion of the defects found.
Kick-off
An optional step in a review procedure is a kick-off meeting. The goal of this meeting is to get everybody on the same wavelength regarding the document under review and to commit to the time that will be spent on checking. Also the result of the entry check and defined exit criteria are discussed in case of a more formal review. In general a kick-off is highly recommended since there is a strong positive effect of a kick-off meeting on the motivation of reviewers and thus the effectiveness of the review process. At customer sites, we have measured results up to 70% more major defects found per page as a result of performing a kick-off, [van Veenendaal and van der Zwan, 2000]
During the kick-off meeting the reviewers receive a short introduction on the objectives of the review and the documents. The relationships between the document under review and the other documents (sources) are explained, especially if the number of related documents is high.
Role assignments, checking rate, the pages to be checked, process changes and possible other questions are also discussed during this meeting. Of course the distribution of the document under review, source documents and other related documentation, can also be done during the kick-off.

#### Preparation
The participants work individually on the document under review using the related documents, procedures, rules and checklists provided. The individual participants identify defects, questions and comments, according to their

<!-- p.64 -->
- understanding of the document and role. All issues are recorded, preferably using a logging form. Spelling mistakes are recorded on the document under review but not mentioned during the meeting. The annotated document will be given to the author at the end of the logging meeting. Using checklists during this phase can make reviews more effective and efficient, for example a specific checklist based on perspectives such as user, maintainer, tester or operations, or a checklist for typical coding problems.
- A critical success factor for a thorough preparation is the number of pages checked per hour. This is called the checking rate. The optimum checking rate is the result of a mix of factors, including the type of document, its com- plexity, the number of related documents and the experience of the reviewer.
- Usually the checking rate is in the range of five to ten pages per hour, but may be much less for formal inspection, e.g. one page per hour. During preparation, participants should not exceed this criterion. By collecting data and measuring the review process, company-specific criteria for checking rate and document size (see planning phase) can be set, preferably specific to a document type.

#### Review meeting
- The meeting typically consists of the following elements (partly depending on the review type): logging phase, discussion phase and decision phase.
- During the logging phase the issues, e.g. defects, that have been identified during the preparation are mentioned page by page, reviewer by reviewer and are logged either by the author or by a scribe. A separate person to do the logging (a scribe) is especially useful for formal review types such as an inspec- tion. To ensure progress and efficiency, no real discussion is allowed during the logging phase. If an issue needs discussion, the item is logged and then handled in the discussion phase. A detailed discussion on whether or not an issue is a defect is not very meaningful, as it is much more efficient to simply log it and proceed to the next one. Furthermore, in spite of the opinion of the team, a dis- cussed and discarded defect may well turn out to be a real one during rework.
- Every defect and its severity should be logged. The participant who identifies the defect proposes the severity. Severity classes could be:
- Critical: defects will cause downstream damage; the scope and impact of the defect is beyond the document under inspection.
- Major, defects could cause a downstream effect (e.g. a fault in a design can result in an error in the implementation).
- Minor, defects are not likely to cause downstream damage (e.g. non-compli ance with the standards and templates). ,
- In order to keep the added value of reviews, spelling errors are not part of the defect classification. Spelling defects are noted, by the participants, in the document under review and given to the author at the end of the meeting or could be dealt with in a separate proofreading exercise.
- During the logging phase the focus is on logging as many defects as possible within a certain timeframe. To ensure this, the moderator tries to keep a good logging rate (number of defects logged per minute). In a well-led and disci- plined formal review meeting, the logging rate should be between one and two defects logged per minute.

<!-- p.65 -->
- For a more formal review, the issues classified as discussion items will be handled during this meeting phase. Informal reviews will often not have a separate logging phase and will start immediately with discussion. Participants can take part in the discussion by bringing forward their comments and reasoning. As chairman of the discussion meeting, the moderator takes care of people issues. For example, the moderator prevents discussions from getting too personal, rephrases remarks if necessary and calls for a break to cool down 'heated' discussions and/or participants.
- Reviewers who do not need to be in the discussion may leave, or stay as a learning exercise. The moderator also paces this part of the meeting and ensures that all discussed items either have an outcome by the end of the meeting, or are defined as an action point if a discussion cannot be solved during the meeting. The outcome of discussions is documented for future reference.
- At the end of the meeting, a decision on the document under review has to be made by the participants, sometimes based on formal exit criteria. The most important exit criterion is the average number of critical and/or major defects found per page (e.g. no more than three critical/major defects per page). If the number of defects found per page exceeds a certain level, the document must be reviewed again, after it has been reworked. If the document complies with the exit criteria, the document will be checked during follow-up by the moderator or one or more participants. Subsequently, the document can leave the review process.
- If a project is under pressure, the moderator will sometimes be forced to skip re-reviews and exit with a defect-prone document. Setting, and agreeing, quantified exit level criteria helps the moderator to make firm decisions at all times.
- In addition to the number of defects per page, other exit criteria are used that measure the thoroughness of the review process, such as ensuring that all pages have been checked at the right rate. The average number of defects per page is only a valid quality indicator if these process criteria are met.

#### Rework
Based on the defects detected, the author will improve the document under review step by step. Not every defect that is found leads to rework. It is the author's responsibility to judge if a defect has to be fixed. If nothing is done about an issue for a certain reason, it should be reported to at least indicate that the author has considered the issue.
- Changes that are made to the document should be easy to identify during follow-up. Therefore the author has to indicate where changes are made (e.g.
using 'Track changes' in word-processing software).

#### Follow-up
The moderator is responsible for ensuring that satisfactory actions have been taken on all (logged) defects, process improvement suggestions and change requests. Although the moderator checks to make sure that the author has taken action on all known defects, it is not necessary for the moderator to check all the corrections in detail. If it is decided that all participants will check the updated document, the moderator takes care of the distribution and collects

<!-- p.66 -->
- f the feedback. For more formal review types the moderator checks for compli- ance to the exit criteria.
- In order to control and optimize the review process, a number of measure- ments are collected by the moderator at each step of the process. Examples of such measurements include number of defects found, number of defects found per page, time spent checking per page, total review effort, etc. It is the respon- sibility of the moderator to ensure that the information is correct and stored for future analysis.

#### 3.2.2 Roles and responsibilities
- The participants in any type of formal review should have adequate knowledge of the review process. The best, and most efficient, review situation occurs when the participants gain some kind of advantage for their own work during review- ing. In the case of an inspection or technical review, participants should have been properly trained as both types of review have proven to be far less success- ful without trained participants. This indeed is perceived as being a critical success factor.
- The best formal reviews come from well-organized teams, guided by trained moderators (or review leaders). Within a review team, four types of participants can be distinguished: moderator, author, scribe and reviewer. In addition man- agement needs to play a role in the review process.

#### The moderator
- The moderator (or review leader) leads the review process. He or she deter- mines, in co-operation with the author, the type of review, approach and the composition of the review team. The moderator performs the entry check and the follow-up on the rework, in order to control the quality of the input and output of the review process. The moderator also schedules the meeting, disseminates documents before the meeting, coaches other team members, paces the meeting, leads possible discussions and stores the data that is collected.

#### The author
- As the writer of the document under review, the author's basic goal should be to learn as much as possible with regard to improving the quality of the document, but also to improve his or her ability to write future documents.
- The author's task is to illuminate unclear areas and to understand the defects found.

#### The scribe
- During the logging meeting, the scribe (or recorder) has to record each defect mentioned and any suggestions for process improvement. In practice it is often the author who plays this role, ensuring that the log is readable and understand- able. If authors record their own defects, or at least make their own notes in their own words, it helps them to understand the log better during rework.
- However, having someone other than the author take the role of the scribe (e.g. the moderator) can have significant advantages, since the author is freed up to think about the document rather than being tied down with lots of writing.

<!-- p.67 -->

#### The reviewers
The task of the reviewers (also called checkers or inspectors) is to check any material for defects, mostly prior to the meeting. The level of thoroughness required depends on the type of review. The level of domain knowledge or technical expertise needed by the reviewers also depends on the type of review.
Reviewers should be chosen to represent different perspectives and roles in the review process. In addition to the document under review, the material reviewers receive includes source documents, standards, checklists, etc. In general, the fewer source and reference documents provided, the more domain expertise regarding the content of the document under review is needed.

#### The manager
The manager is involved in the reviews as he or she decides on the execution of reviews, allocates time in project schedules and determines whether review process objectives have been met. The manager will also take care of any review training requested by the participants. Of course a manager can also be involved in the review itself depending on his or her background, playing the role of a reviewer if this would be helpful.

**3.2.3 Types of review**
A single document may be the subject of more than one review. If more than one type of review is used, the order may vary. For example, an informal review may be carried out before a technical review, or an inspection may be carried out on a requirements specification before a walkthrough with customers. It is apparent that none of the following types of review is the 'winner', but the different types serve different purposes at different stages in the life cycle of a document.
- The main review types, their main characteristics and common objectives are described below.
Walkthrough
A walkthrough is characterized by the author of the document under review guiding the participants through the document and his or her thought processes, to achieve a common understanding and to gather feedback. This is especially useful if people from outside the software discipline are present, who are not used to, or cannot easily understand software development documents.
The content of the document is explained step by step by the author, to reach consensus on changes or to gather information.
- Within a walkthrough the author does most of the preparation. The participants, who are selected from different departments and backgrounds, are not required to do a detailed study of the documents in advance. Because of the way the meeting is structured, a large number of people can participate and this larger audience can bring a great number of diverse viewpoints regarding the contents of the document being reviewed as well as serving an educational purpose. If the audience represents a broad cross-section of skills and disciplines, it can give assurance that no major defects are 'missed' in the walkthrough. A walkthrough is especially useful for higher-level documents, such as requirement specifications and architectural documents.

<!-- p.68 -->
- The specific goals of a walkthrough depend on its role in the creation of the document. In general the following goals can be applicable:
- to present the document to stakeholders both within and outside the soft ware discipline, in order to gather information regarding the topic under documentation;
- to explain (knowledge transfer) and evaluate the contents of the docu ment;
- to establish a common understanding of the document;
- to examine and discuss the validity of proposed solutions and the viability of alternatives, establishing consensus.
- Key characteristics of walkthroughs are:
- The meeting is led by the authors; often a separate scribe is present.
- Scenarios and dry runs may be used to validate the content.
- Separate pre-meeting preparation for reviewers is optional.

#### Technical review
- A technical review is a discussion meeting that focuses on achieving con- sensus about the technical content of a document. Compared to inspec- tions, technical reviews are less formal and there is little or no focus on defect identification on the basis of referenced documents, intended read- ership and rules. During technical reviews defects are found by experts, who focus on the content of the document. The experts that are needed for a technical review are, for example, architects, chief designers and key users. In practice, technical reviews vary from quite informal to very formal.
- The goals of a technical review are to:
- assess the value of technical concepts and alternatives in the product and project environment;
- establish consistency in the use and representation of technical concepts;
- ensure, at an early stage, that technical concepts are used correctly;
- inform participants of the technical content of the document.
- Key characteristics of a technical review are:
- It is a documented defect-detection process that involves peers and technical experts.
- It is often performed as a peer review without management partici pation.
- Ideally it is led by a trained moderator, but possibly also by a technical expert.
- A separate preparation is carried out during which the product is examined and the defects are found.
- More formal characteristics such as the use of checklists and a logging list or issue log are optional.

<!-- p.69 -->
Inspection
Inspection is the most formal review type. The document under inspection is prepared and checked thoroughly by the reviewers before the meeting, comparing the work product with its sources and other referenced documents, and using rules and checklists. In the inspection meeting the defects found are logged and any discussion is postponed until the discussion phase. This makes the inspection meeting a very efficient meeting.
- The reason for carrying out inspections can be explained by using
Weinberg's concept of egoless engineering [Weinberg, 1971]. Weinberg refers to the human tendency to self-justify actions. Since we tend not to see evidence that conflicts with our strong beliefs, our ability to find errors in our own work is impaired. Because of this tendency, many engineering organizations have established independent test groups that specialize in finding defects. Similar principles have led to the introduction of inspections and reviews in general.
- Depending on the organization and the objectives of a project, inspections can be balanced to serve a number of goals. For example, if the time to market is extremely important, the emphasis in inspections will be on efficiency. In a safety-critical market, the focus will be on effectiveness.
- The generally accepted goals of inspection are to:
- help the author to improve the quality of the document under inspection;
- remove defects efficiently, as early as possible;
- improve product quality, by producing documents with a higher level of quality;
- create a common understanding by exchanging information among the inspection participants;
- train new employees in the organization's development process;
- learn from defects found and improve processes in order to prevent recur rence of similar defects;
- sample a few pages or sections from a larger document in order to measure the typical quality of the document, leading to improved work by individuals in the future, and to process improvements.
- Key characteristics of an inspection are:
- It is usually led by a trained moderator (certainly not by the author).
- It uses defined roles during the process.
- It involves peers to examine the product.
- Rules and checklists are used during the preparation phase.
- A separate preparation is carried out during which the product is examined and the defects are found.
- The defects found are documented in a logging list or issue log.
- A formal follow-up is carried out by the moderator applying exit criteria.
- Optionally, a causal analysis step is introduced to address process improve ment issues and learn from the defects found.
- Metrics are gathered and analyzed to optimize the process.

<!-- p.70 -->

**3.2.4 Success factors for reviews**
- Implementing (formal) reviews is not easy as there is no one way to success and there are numerous ways to fail. The next list contains a number of critical success factors that improve the chances of success when implementing reviews.
- It aims to answer the question, 'How do you start (formal) reviews?'.
- Find a 'champion'
- A champion is needed, one who will lead the process on a project or organiza- tional level. They need expertise, enthusiasm and a practical mindset in order to guide moderators and participants. The authority of this champion should be clear to the entire organization. Management support is also essential for success. They should, amongst other things, incorporate adequate time for review activities in project schedules.
- Pick things that really count
- Select the documents for review that are most important in a project.
- Reviewing highly critical, upstream documents like requirements and architec- ture will most certainly show the benefits of the review process to the project.
- These invested review hours will have a clear and high return on investment.
- In addition make sure each review has a clear objective and the correct type of review is selected that matches the defined objective. Don't try and review everything by inspection; fit the review to the risk associated with the docu- ment. Some documents may only warrant an informal review and others will repay using inspection. Of course it is also of utmost importance that the right people are involved.
- Explicitly plan and track review activities
- To ensure that reviews become part of the day-to-day activities, the hours to be spent should be made visible within each project plan. The engineers involved are prompted to schedule time for preparation and, very impor- tantly, rework. Tracking these hours will improve planning of the next review. As stated earlier, management plays an important part in planning of review activities.
- Train participants
- It is important that training is provided in review techniques, especially the more formal techniques, such as inspection. Otherwise the process is likely to be impeded by those who don't understand the process and the reasoning behind it. Special training should be provided to the moderators to prepare them for their critical role in the review process.
- Manage people issues
- Reviews are about evaluating someone's document. Some reviews tend to get too personal when they are not well managed by the moderator. People issues and psychological aspects should be dealt with by the moderator and should be part of the review training, thus making the review a positive experience for the author. During the review, defects should be welcomed and expressed objectively.

<!-- p.71 -->
Follow the rules but keep it simple
Follow all the formal rules until you know why and how to modify them, but make the process only as formal as the project culture or maturity level allows.
Do not become too theoretical or too detailed. Checklists and roles are recommended to increase the effectiveness of defect identification.
Continuously improve process and tools
Continuous improvement of process and supporting tools (e.g. checklists), based upon the ideas of participants, ensures the motivation of the engineers involved. Motivation is the key to a successful change process. There should also be an emphasis, in addition to defect finding, on learning and process improvement.
Report results
Report quantified results and benefits to all those involved as soon as possible, and discuss the consequences of defects if they had not been found this early.
Costs should of course be tracked, but benefits, especially when problems don't occur in the future, should be made visible by quantifying the benefits as well as the costs.
Just do it!
The process is simple but not easy. Each step of the process is clear, but experience is needed to execute them correctly. So, try to get experienced people to observe and help where possible. But most importantly, start doing reviews and start learning from every review.

#### 3.3 STATIC ANALYSIS BY TOOLS

#### 1 Describe the objective of static analysis and compare it to

#### dynamic

#### testing. (K2)

#### 2 Recall typical defects identified by static analysis and

#### compare them to

#### reviews and dynamic testing. (Kl)

#### 3 List typical benefits of static analysts. (Kl)

#### 4 List typical code and design defects that may be identified

#### by static

#### analysis tools. (Kl)
There is much to be done examining software work products without actually running the system. For example, we saw in the previous section that we can carefully review requirements, designs, code, test plans and more, to find defects and fix them before we deliver a product to a customer. In this section, we focus on a different kind of static testing, where we carefully examine requirements, designs and code, usually with automated assistance to ferret out

<!-- p.72 -->
- additional defects before the code is actually run. Thus, what is called static analysis is just another form of testing.
- Static analysis is an examination of requirements, design and code that differs from more traditional dynamic testing in a number of important ways:
- Static analysis is performed on requirements, design or code without actually executing the software artifact being examined.
- Static analysis is ideally performed before the types of formal review dis cussed in Section 3.2.
- Static analysis is unrelated to dynamic properties of the requirements, design and code, such as test coverage.
- The goal of static analysis is to find defects, whether or not they may cause failures. As with reviews, static analysis finds defects rather than failures.
- For static analysis there are many tools, and most of them focus on soft- ware code. Static analysis tools are typically used by developers before, and sometimes during, component and integration testing and by designers during software modeling. The tools can show not only structural attributes
- (code metrics), such as depth of nesting or cyclomatic number and check against coding standards, but also graphic depictions of control flow, data relationships and the number of distinct paths from one line of code to another. Even the compiler can be considered a static analysis tool, since it builds a symbol table, points out incorrect usage and checks for non-compli- ance to coding language conventions (syntax).
- One of the reasons for using static analysis (coding standards and the like) is related to the characteristics of the programming languages themselves.
- One may think that the languages are safe to use, because at least the stan- dards committee knows where the problems are. But this would be wrong.
- Adding to the holes left by the standardization process, programmers con- tinue to report features of the language, which though well-defined, lead to recognizable fault modes. By the end of the 1990s, approximately 700 of these additional problems had been identified in standard C. It is now clear that such fault modes exist. It can be demonstrated that they frequently escape the scrutiny of conventional dynamic testing, ending up in commer- cial products. These problems can be found by using static analysis tools to detect them. In fact, many of the 700 fault modes reported in C can be detected in this way! In a typical C program, there is an average of approxi- mately eight such faults per 1000 lines of source code; they are embedded in the released code, just waiting to cause the code to fail [Hatton, 1997].
- Dynamic testing simply did not detect them. C is not the culprit here; this exercise can be carried out for other languages with broadly the same results.
- All programming languages have problems and programmers cannot assume that they are protected against them. And nothing in the current interna- tional process of standardizing languages will prevent this from happening in the future.
- The various features of static analysis tools are discussed below, with a special focus toward static code analysis tools since these are the most common in day-to-day practice. Note that static analysis tools analyze software code, as well as generated output such as HTML and XML.

<!-- p.73 -->

#### 3.3.1 Coding standards
Checking for adherence to coding standards is certainly the most well-known of all features. The first action to be taken is to define or adopt a coding standard. Usually a coding standard consists of a set of programming rules (e.g.
'Always check boundaries on an array when copying to that array'), naming conventions (e.g. 'Classes should start with capital C) and layout specifications (e.g. 'Indent 4 spaces'). It is recommended that existing standards are adopted. The main advantage of this is that it saves a lot of effort. An extra reason for adopting this approach is that if you take a well-known coding standard there will probably be checking tools available that support this standard.
It can even be put the other way around: purchase a static code analyzer and declare (a selection of) the rules in it as your coding standard. Without such tools, the enforcement of a coding standard in an organization is likely to fail.
There are three main causes for this: the number of rules in a coding standard is usually so large that nobody can remember them all; some context-sensitive rules that demand reviews of several files are very hard to check by human beings; and if people spend time checking coding standards in reviews, that will distract them from other defects they might otherwise find, making the review process less effective.

#### 3.3.2 Code metrics
As stated, when performing static code analysis, usually information is calculated about structural attributes of the code, such as comment frequency, depth of nesting, cyclomatic number and number of lines of code.
This information can be computed not only as the design and code are being created but also as changes are made to a system, to see if the design or code is becoming bigger, more complex and more difficult to understand and maintain. The measurements also help us to decide among several design alternatives, especially when redesigning portions of existing code.
There are many different kinds of structural measures, each of which tells us something about the effort required to write the code in the first place, to understand the code when making a change, or to test the code using particular tools or techniques.
Experienced programmers know that 20% of the code will cause 80% of the problems, and complexity analysis helps to find that all-important 20%, which relate back to the principle on defect clustering as explained in Chapter 1.
Complexity metrics identify high risk, complex areas.
The cyclomatic complexity metric is based on the number of decisions in a program. It is important to testers because it provides an indication of the amount of testing (including reviews) necessary to practically avoid defects. In other words, areas of code identified as more complex are candidates for reviews and additional dynamic tests. While there are many ways to calculate cyclomatic complexity, the easiest way is to sum the number of binary decision statements (e.g. if, while, for, etc.) and add 1 to it. A more formal definition regarding the calculation rules is provided in the glossary.

<!-- p.74 -->

#### Below is a simple program as an

#### example:

#### IF A = 354

#### THEN IF B > C

#### THEN A = B

#### ELSE A = C

#### ENDIF

#### ENDIF

#### Print A

#### The control flow generated from the program would look like

#### Figure 3.2.

#### The control flow shows seven nodes (shapes) and eight edges

#### (lines), thus using the formal formula the cyclomatic complexity

#### is 8-7 + 2 = 3. In this case there is no graph called or subroutine.

#### Alternatively one may calculate the cyclomatic complexity using

#### the decision points rule. Since there are two decision points, the

#### cyclomatic complexity is 2 + 1 = 3.

#### 3.3.3 Code structure

#### There are many different kinds of structural measures, each of which

#### tells us something about the effort required to write the code in the

#### first place, to understand the code when making a change, or to test

#### the code using particular tools or techniques. It is often assumed that

#### a large module takes longer to specify, design, code and test than a

#### smaller one. But in fact the code's structure plays a big part. There

#### are several aspects of code structure to consider:
- control flow structure;
- data flow structure;
- data structure.

#### The control flow structure addresses the sequence in which the

#### instructions are executed. This aspect of structure reflects the

#### iterations and loops in a program's design. If only the size of a

#### program is measured, no information is provided on how often an

#### instruction is executed as it is run. Control flow analysis can also be

#### used to identify unreachable (dead) code. In fact many of the code

#### metrics relate to the control flow structure, e.g. number of nested

#### levels or cyclomatic complexity.

<!-- p.75 -->
Data flow structure follows the trail of a data item as it is accessed and modified by the code. Many times, the transactions applied to data are more complex than the instructions that implement them. Thus, using data flow measures it is shown how the data act as they are transformed by the program.
Defects can be found such as referencing a variable with an undefined value and variables that are never used.
Data structure refers to the organization of the data itself, independent of the program. When data is arranged as a list, queue, stack, or other well-defined structure, the algorithms for creating, modifying or deleting them are more likely to be well-defined, too. Thus, the data structure provides a lot of information about the difficulty in writing programs to handle the data and in designing test cases to show program correctness. That is, sometimes a program is complex because it has a complex data structure, rather than because of complex control or data flow.
The important thing for the tester is to be aware that the above mentioned static analysis measures can be used as early warning signals of how good the code is likely to be when it is finished.
In summary the value of static analysis is especially for:
- early detection of defects prior to test execution;
- early warning about suspicious aspects of the code, design or requirements;
- identification of defects not easily found in dynamic testing;
- improved maintainability of code and design since engineers work according to documented standards and rules;
- prevention of defects, provided that engineers are willing to learn from their errors and continuous improvement is practised.

<!-- p.76 -->

#### CHAPTER REVIEW
- Let's review what you have learned in this chapter.
- From Section 3.1, you should be able to explain the importance and advan- tages of static testing. You should know the difference between static testing and dynamic testing, and also understand the concept of reviews. You should be able to recognize the software work products that can be examined by static testing. You should know the glossary terms static testing, dynamic testing and

#### reviews.
- From Section 3.2, you should understand the difference between formal and informal reviews. You should be able to recall the main phases of a typical formal review. The main roles within reviews and their responsibilities should be clear to you. You should know the differences between the various types of formal review: technical review, walkthrough and inspection. Finally you should be able to explain the factors for successful performance of reviews. You should

#### know the glossary terms entry criteria, exit criteria, formal

#### review, informal review, inspection, moderator, reviewer, scribe,

#### technical review and walkthrough.
- From Section 3.3, you should understand the objective of static analysis and be able to compare it to static and dynamic testing. You should be able to describe the main features of static analysis and recall typical defects that can be found using static analysis. Finally, you should be able to recall the benefits of using static analysis. You should know the glossary terms compiler, cyclo-

#### matic complexity, control flow, data flow and static analysis.

<!-- p.77 -->

#### SAMPLE EXAM QUESTIONS

#### inspection is led by a trained

#### Question 1 Which of the following

#### moderator.

#### artifacts can be examined by using review

#### techniques?

#### Question 6 Which of the following

#### characteristics and types of review

#### a. Software code

#### processes belong together?

#### b. Requirements specification

#### 1. Led by the author

#### c. Test designs

#### 2. Undocumented

#### d. All of the above

#### 3. No management participation

#### 4. Led by a trained moderator or leader

#### Question 2 Which statement about the

#### 5. Uses entry and exit criteria

#### function of a static analysis tool is true?

#### s. Inspection

#### a. Gives quality information about the

#### t. Technical review

#### code without executing it.

#### u. Informal review

#### b. Checks expected results against actual

#### v. Walkthrough

#### results.

#### a. s = 4, t = 3, u = 2 and 5, v = 1

#### c. Can detect memory leaks.

#### b. s = 4 and 5, t = 3, u = 2, v = 1

#### d. Gives information about what code has

#### c. s = 1 and 5, t = 3, u = 2, v = 4

#### and has not been exercised.

#### d. s = 5, t = 4, u = 3, v = 1 and 2

#### Question 3 Which is not a type of

#### Question 7 What statement about static

#### review?

#### analysis is true?

#### a. Walkthrough

#### a. With static analysis, defects can be

#### b. Inspection

#### found that are

#### c. Informal review

#### difficult to find with dynamic testing.

#### d. Management approval

#### b. Compiling is not a form of static

#### analysis.

#### Question 4 What statement about

#### c. When properly performed, static

#### reviews is true?

#### analysis makes

#### functional testing redundant.

#### a. Inspections are led by a trained

#### moderator,

#### d. Static analysis finds all faults.

#### whereas technical reviews are not

#### necessarily.

#### Question 8 Which of the following

#### b. Technical reviews are led by a

#### statements about early test design are true

#### trained leader, inspections are not.

#### and which are false?

#### c. In a walkthrough, the author does not

#### 1. Defects found during early test design

#### attend.

#### are more expensive to fix.

#### 2. Early test design can find defects.

#### d. Participants for a walkthrough always

#### 3. Early test design can cause

#### need to be thoroughly trained.

#### changes to the requirements.

#### 4. Early test design takes more effort.

#### Question 5 What is the main difference

#### a. 1 and 3 are true. 2 and 4 are false.

#### between a walkthrough and an

#### inspection?

#### b. 2 is true. 1, 3 and 4 are false.

#### a. An inspection is led by the authors,

#### c. 2 and 3 are true. 1 and 4 are false.

#### whilst a walk

#### d. 2, 3 and 4 are true. 1 is false.

#### through is led by a trained moderator.

#### b. An inspection has a trained leader,

#### Question 9 Static code analysis typically

#### whilst a walk through has no leader.

#### identifies all but one of the following

#### c. Authors are not present during

#### problems. Which is it?

#### inspections, whilst

#### a. Unreachable code

#### they are during walkthroughs.

#### b. Undeclared variables

#### d. A walkthrough is led by the author,

#### c. Faults in the requirements

#### whilst an

#### d. Too few comments
