# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 17: Software Quality

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 551–577 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.551 -->

#### Software Quality
- Quality is never an accident; it is always the result of intelligent effort.
- — John Ruskin

#### FIVE VIEWS OF SOFTWARE QUALITY
In the early days of computers, software developers mainly focused on product functionalities, and most of the end users were highly qualified professionals, such as mathematicians, scientists, and engineers. Development of personal computers and advances in computer networks, the World Wide Web, and graphical user interface made computer software highly accessible to all kinds of users. These days there is widespread computerization of many processes that used to be done by hand. For example, until the late 1990s taxpayers used to file returns on paper, but these days there are numerous web-based tax filing systems. There has been increasing customer expectations in terms of better quality in software products, and developers are under tremendous pressure to deliver high-quality products at a lower cost. Even though competing products deliver the same functionalities, it is the lower cost products with better quality attributes that survive in the competitive market. Therefore, all stakeholders—users, customers, developers, testers, and managers—in a product must have a broad understanding of the overall concept of software quality.
- A number of factors influence the making and buying of software products.
These factors are user's needs and expectations, the manufacturer's considerations, the inherent characteristics of a product, and the perceived value of a product. To be able to capture the quality concept, it is important to study quality from a broader perspective. This is because the concept of quality predates software development.
In a much cited paper published in the Sloan Management Review [1], Garvin has analyzed how quality is perceived in different manners in different domains, namely, philosophy, economics, marketing, and management:
- Transcendental View: In the transcendental view quality is something that can be recognized through experience but is not defined in some tractable
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.552 -->
- SOFTWARE QUALITY form. Quality is viewed to be something ideal, which is too complex to lend itself to be precisely defined. However, a good-quality object stands out, and it is easily recognized. Because of the philosophical nature of the transcendental view, no effort is made to express it using concrete measures.
- User View: The user view concerns the extent to which a product meets user needs and expectations. Quality is not just viewed in terms of what a product can deliver, but it is also influenced by the service provisions in the sales contract. In this view, a user is concerned with whether or not a product is fit for use. This view is highly personalized in nature. The idea of operational profile, discussed in Chapter 15, plays an important role in this view. Because of the personalized nature of the product view, a product is considered to be of good quality if it satisfies the needs of a large number of customers. It is useful to identify what product attributes users consider to be important. The reader may note that the user view can encompass many subjective elements apart from the expected functionalities central to user satisfaction. Examples of subjective elements are usability, reliability, testability, and efficiency.
- Manufacturing View: The manufacturing view has its genesis in the manu- facturing sectors, such as the automobile and electronics sectors. In this view, quality is seen as conforming to requirements. Any deviation from the stated requirements is seen as reducing the quality of the product. The concept of process plays a key role in the manufacturing view. Products are to be manufactured "right the first time" so that development cost and maintenance cost are reduced. However, there is no guarantee that con- forming to process standards will lead to good products. Some criticize this view with an argument that conformance to a process can only lead to uniformity in the products, and, therefore, it is possible to manufacture bad-quality products in a consistent manner. However, product quality can be incrementally enhanced by continuously improving the process. Devel- opment of the capability maturity model (CMM) [2] and ISO 9001 [3] are based on the manufacturing view.
- Product View: The central hypothesis in the product view is this: If a prod- uct is manufactured with good internal properties, then it will have good external qualities. The product view is attractive because it gives rise to an opportunity to explore causal relationships between internal properties and external qualities of a product. In this view, the current quality level of a product indicates the presence or absence of measurable product prop- erties. The product view of quality can be assessed in an objective manner.
- An example of the product view of software quality is that high degree of modularity, which is an internal property, makes a software testable and maintainable.
- Value-Based View: The value-based view represents a merger of two inde- pendent concepts: excellence and worth. Quality is a measure of excel- lence, and value is a measure of worth. The central idea in the value-based

<!-- p.553 -->
- 17.1 FIVE VIEWS OF SOFTWARE QUALITY view is how much a customer is willing to pay for a certain level of qual- ity. The reality is that quality is meaningless if a product does not make economic sense. Essentially, the value-based view represents a trade-off between cost and quality.
- The five viewpoints help us in understanding different

**Measuring Quality** aspects of the quality concept. On the other hand, measurement allows us to have a quantitative view of the quality concept. In the following, we explain the reasons for developing a quantitative view of a software system [4]:
- Measurement allows us to establish baselines for qualities. Developers must know the minimum level of quality they must deliver for a product to be acceptable.
- Organizations make continuous improvements in their process models—and an improvement has a cost associated with it. Organizations need to know how much improvement in quality is achieved at a certain cost incurred due to process improvement. This causal relationship is useful in making management decisions concerning process improvement.
- Sometimes it may be worth investing more in process improvement, whereas some other time the return may not be significant.
- The present level of quality of a product needs to be evaluated so the need for improvements can be investigated.
- The user's view encompasses a number
- Measurement of User's View of quality factors, such as functionality, reliability, and usability. It is easy to measure how much of the functionalities a software product delivers by designing at least one test case for each functionality. A product may require multiple test cases for the same functionality if the functionality is to be performed in different execution environments. Then, the ratio of the number of passed test cases to the total number of test cases designed to verify the functionalities is a measure of the functionalities delivered by the product. Among the qualities that reflect the user's view, the concept of reliability has drawn the most attention of researchers.
- In the ISO 9126 quality model, usability has been broken down into three subcharacteristics, namely, learnability, understandability, and operability. Learnability can be specified as the average elapsed time for a typical user to gain a certain level of competence in using the product. Similarly, understandability can be quantified as the average time needed by a typical user to gain a certain level of understanding of the product. One can quantify operability in a similar manner. The basic idea of breaking down usability into learnability, understandability, and operability can be seen in light of Gilb's technique [5]: The quality concept is broken down into component parts until each can be stated in terms of directly measurable attributes. Gilb's technique is a general one to be applicable to a wide variety of user-level qualities.
- Manufacturers are interested in
- Measurement of Manufacturer's View obtaining measures of the following two different quantities:

<!-- p.554 -->
- SOFTWARE QUALITY
- Defect Count: How many defects have been detected?
- Rework Cost: How much does it cost to fix the known defects?
Defect count represents the number of all the defects that have been detected so far. If a product is in operation, this count includes the defects detected during development and operation. A defect count reflects the quality of work produced.
Merely counting the defects is of not much use unless something can be done to improve the development process to reduce the defect count in subsequent projects.
One can analyze the defects as follows:
- For each defect identify the development phase in which it was introduced and the phase in which it was discovered. Let us assume that a large frac- tion of the defects are introduced in the requirements gathering phase, and those are discovered during system testing. Then, we can conclude that requirement analysis was not adequately performed. We can also conclude that work done subsequently, such as design verification and unit testing, were not of high standard. If a large number of defects are found dur- ing system operation, one can say that system testing was not rigorously performed.
- Categorize the defects based on modules. Assuming that a module is a cohesive entity performing a well-defined task, by identifying the modules containing most of the defects we can identify where things are going wrong. This information can be used in managing resources. For example, if a large number of defects are found in a communication module in a distributed application, more resource could be allocated to train developers in the details of the communication system.
- To compare defects across modules and products in a meaningful way, normalize the defect count by product size. By normalizing defect count by product size in terms of the number of LOC, we can obtain a measure, called defect density. Intuitively, defect density is expressed as the number of defects found per thousand lines of code.
- Separate the defects found during operation from the ones found during development. The ratio of the number of defects found during operation to the total number of defects is a measure of the effectiveness of the entire gamut of test activities. If the ratio is close to zero, we can say that testing was highly effective. On the other hand, if the ratio is farther from the ideal value of zero, say, 0.2, it is apparent that all the testing activities detected only 80% of the defects.
- After defects are detected, the developers make an effort to fix them. Ultimately, it costs some money to fix defects—this is apart from the "reputation"
cost to an organization from defects discovered during operation. The rework cost includes all the additional cost associated with defect-related activities, such as fixing documents. Rework is an additional cost that is incurred due to work being done in a less than perfect manner the first time it was done. It is obvious that

<!-- p.555 -->
- 17.2 MCCALL'S QUALITY FACTORS AND CRITERIA organizations strive to reduce the total cost of software development, including the rework cost. The rework cost can be split into two parts as follows:
- Development Rework Cost: This is the rework cost incurred before a product is released to the customers.
- Operation Rework Cost: This is the rework cost incurred when a product is in operation.
On the one hand, the development rework cost is a measure of development efficiency. In other words, if the development rework cost is zero, then the development efficiency is very high. On the other hand, the operation rework cost is a measure of the delivered quality of the product in operation. If the development rework cost is zero, then the delivered quality of the product in operation is very high. This is because the customers have not encountered any defect and, consequently, the development team is not spending any resource on defect fixing.

#### MCCALL'S QUALITY FACTORS AND CRITERIA
The concept of software quality and the efforts to understand it in terms of measurable quantities date back to the mid-1970s. McCall, Richards, and Walters [6]
were the first to study the concept of software quality in terms of quality factors and quality criteria.

#### Quality Factors
A quality factor represents a behavioral characteristic of a system. Some examples of high-level quality factors are correctness, reliability, efficiency, testability, portability, and reusability. A full list of the quality factors will be given in a later part of this section. As the examples show, quality factors are external attributes of a software system. Customers, software developers, and quality assurance engineers are interested in different quality factors to a different extent.
For example, customers may want an efficient and reliable software with less concern for portability. The developers strive to meet customer needs by making their system efficient and reliable, at the same time making the product portable and reusable to reduce the cost of software development. The software quality assurance team is more interested in the testability of a system so that some other factors, such as correctness, reliability, and efficiency, can be easily verified through testing. The testability factor is important to developers and customers as well: (i) Developers want to test their product before delivering it to the software quality assurance team and (ii) customers want to perform acceptance tests before taking delivery of a product. In Table 17.1, we list the quality factors as defined by McCall et al. [6]. Now we explain the 11 quality factors in more detail:
- Correctness: A software system is expected to meet the explicitly specified functional requirements and the implicitly expected nonfunctional require- ments. If a software system satisfies all the functional requirements, the

<!-- p.556 -->
- SOFTWARE QUALITY
TABLE 17.1
- McCall's Quality Factors
Quality Factors
- Definition
Correctness
- Extent to which a program satisfies its specifications and fulfills the user's mission objectives
Reliability
- Extent to which a program can be expected to perform its intended function with required precision
Efficiency
- Amount of computing resources and code required by a program to perform a function
Integrity
- Extent to which access to software or data by unauthorized persons can be controlled
Usability
- Effort required to learn, operate, prepare input, and interpret output of a program
Maintainability
- Effort required to locate and fix a defect in an operational program
Testability
- Effort required to test a program to ensure that it performs its intended functions
Flexibility
- Effort required to modify an operational program
Portability
- Effort required to transfer a program from one hardware and/or software environment to another
Reusability
- Extent to which parts of a software system can be reused in other applications
Interoperability
- Effort required to couple one system with another
Source: From ref. 6.
- system is said to be correct. However, a correct software system may still be unacceptable to customers if the system fails to meet unstated require- ments, such as stability, performance, and scalability. On the other hand, even an incorrect system may be accepted by users.
- Reliability: It is difficult to construct large software systems which are cor- rect. A few functions may not work in all execution scenarios, and, therefore, the software is considered to be incorrect. However, the soft- ware may still be acceptable to customers because the execution scenarios causing the system to fail may not frequently occur when the system is deployed. Moreover, customers may accept software failures once in a while. Customers may still consider an incorrect system to be reliable if the failure rate is very small and it does not adversely affect their mission objectives. Reliability is a customer perception, and an incorrect software can still be considered to be reliable.
- Efficiency: Efficiency concerns to what extent a software system utilizes resources, such as computing power, memory, disk space, communication bandwidth, and energy. A software system must utilize as little resources as possible to perform its functionalities. For example, by utilizing less communication bandwidth a base station in a cellular telephone network can support more users.

<!-- p.557 -->
- 17.2 MCCALL'S QUALITY FACTORS AND CRITERIA
- Integrity: A system's integrity refers to its ability to withstand attacks to its security. In other words, integrity refers to the extent to which access to software or data by unauthorized persons or programs can be con- trolled. Integrity has assumed a prominent role in today's network-based applications. Integrity is also an issue in multiuser systems.
- Usability: A software system is considered to be usable if human users find it easy to use. Users put much emphasis on the user interface of software sys- tems. Without a good user interface a software system may fizzle out even if it possesses many desired qualities. However, it must be remembered that a good user interface alone cannot make a product successful—the product must also be reliable, for example. If a software fails too often, no good user interface can keep it in the market.
- Maintainability: In general, maintenance refers to the upkeep of products in response to deterioration of their components due to continued use of the products. Maintainability refers to how easily and inexpensively the maintenance tasks can be performed. For software products, there are three categories of maintenance activities: corrective, adaptive, and per- fective. Corrective maintenance is a postrelease activity, and it refers to the removal of defects existing in an in-service software. The existing defects might have been known at the time of release of the product or might have been introduced during maintenance. Adaptive maintenance concerns adjusting software systems to changes in the execution environ- ment. Perfective maintenance concerns modifying a software system to improve some of its qualities.
- Testability: It is important to be able to verify every requirement, both explic- itly stated and simply expected. Testability means the ability to verify requirements. At every stage of software development, it is necessary to consider the testability aspect of a product. Specifically, for each require- ment we try to answer the question: What procedure should one use to test the requirement, and how easily can one verify it? To make a product testable, designers may have to instrument a design with functionalities not available to the customer.
- Flexibility: Flexibility is reflected in the cost of modifying an operational system. As more and more changes are effected in a system throughout its operational phase, subsequent changes may cost more and more. If the initial design is not flexible, it is highly likely that subsequent changes are very expensive. In order to measure the flexibility of a system, one has to find an answer to the question: How easily can one add a new feature to a system?
- Portability: Portability of a software system refers to how easily it can be adapted to run in a different execution environment. An execution environment is a broad term encompassing hardware platform, operat- ing system, distributedness, and heterogeneity of the hardware system, to

<!-- p.558 -->
- SOFTWARE QUALITY name a few. Portability is important for developers because a minor adap- tation of a system can increase its market potential. Moreover, portability gives customers an option to easily move from one execution environ- ment to another to best utilize emerging technologies in furthering their business. Good design principles such as modularity facilitate portability.
- For example, all environment-related computations can be localized in a few modules so that those can be easily identified and modified to port the system to another environment.
- Reusability: Reusability means if a significant portion of one product can be reused, maybe with minor modification, in another product. It may not be economically viable to reuse small components. Reusability saves the cost and time to develop and test the component being reused. In the field of scientific computing, mathematical libraries are commonly reused.
- Reusability is not just limited to product parts, rather it can be applied to processes as well. For example, we are very much interested in developing good processes that are largely repeatable.
- Interoperability: In this age of computer networking, isolated software sys- tems are turning into a rarity. Today's software systems are coupled at the input–output level with other software systems. Intuitively, interop- erability means whether or not the output of one system is acceptable as input to another system; it is likely that the two systems run on different computers interconnected by a network. When we consider Internet-based applications and wireless applications, the need for interoperability is sim- ply overriding. For example, users of document processing packages, such as LaTex and Microsoft Word, want to import a variety of images produced by different graphics packages. Therefore, the graphics packages and the document processing packages must be interoperable. Another example of interoperability is the ability to roam from one cellular phone network in one country to another cellular network in another country.
- The 11 quality factors defined in Table 17.1 have been grouped into three broad categories as follows:
- Product operation
- Product revision
- Product transition
The elements of each of the three broad categories are identified and further explained in Table 17.2. It may be noted that the above three categories relate more to postdevelopment activities expectations and less to in-development activities. In other words, McCall's quality factors emphasize more on the quality levels of a product delivered by an organization and the quality levels of a delivered product relevant to product maintenance. Quality factors in the product operation category refer to delivered quality. Testability is an important quality factor that is of much significance to developers during both product development and maintenance. Maintainability, flexibility, and portability are desired quality factor sought

<!-- p.559 -->
- 17.2 MCCALL'S QUALITY FACTORS AND CRITERIA
TABLE 17.2
- Categorization of McCall's Quality Factors
Quality Categories
- Quality Factors
- Broad Objectives
Product operation
- Correctness
- Does it do what the customer wants?
- Reliability
- Does it do it accurately all of the time?
- Efficiency
- Does it quickly solve the intended problem?
- Integrity
- Is it secure?
- Usability
- Can I run it?
Product revision
- Maintainability
- Can it be fixed?
- Testability
- Can it be tested?
- Flexibility
- Can it be changed?
Product transition
- Portability
- Can it be used on another machine?
- Reusability
- Can parts of it be reused?
- Interoperability
- Can it interface with another system?
Source: From ref. 6.
in a product so that the task of supporting the product after delivery is less expensive. Reusability is a quality factor that has the potential to reduce the development cost of a project by allowing developers to reuse some of the components from an existing product. Interoperability allows a product to coexist with other products, systems, and features.

#### Quality Criteria
A quality criterion is an attribute of a quality factor that is related to software development. For example, modularity is an attribute of the architecture of a software system. A highly modular software allows designers to put cohesive components in one module, thereby increasing the maintainability of the system. Similarly, traceability of a user requirement allows developers to accurately map the requirement to a subset of the modules, thereby increasing the correctness of the system. Some quality criteria relate to products and some to personnel. For example, modularity is a product-related quality criterion, whereas training concerns development and software quality assurance personnel. In Table 17.3, we list the 23 quality criteria defined by McCall et al. [6].

#### Relationship between Quality Factors and Criteria
The relationship between quality factors and quality criteria is shown in Figure 17.1.
An arrow from a quality criterion to a quality factor means that the quality criterion has a positive impact on the quality factor. For example, traceability has a positive impact on correctness. Similarly, the quality criterion simplicity positively impacts reliability, usability, and testability.
- Though it is desirable to improve all the quality factors, doing so may not be possible. This is because, in general, quality factors are not completely independent.
Thus, we note two characteristics of the relationship as follows:

<!-- p.560 -->
- SOFTWARE QUALITY
- Quality criteria
- Quality factors
Traceability
Completeness
- Correctness
Consistency
Accuracy
- Reliability
Error tolerance
Execution efficiency
- Efficiency
Storage efficiency
Access control
- Integrity
Access audit
Operability
Training
- Usability
Communicativeness
Simplicity
Conciseness
- Maintainability
Instrumentation
Self-descriptiveness
- Testability
Expandability
- Flexibility
Generality
- Portability
Modularity
Software–system independence
- Reusability
Machine independence
- Interoperability
Communications commonality
Data commonality
Figure 17.1
- Relation between quality factors and quality criteria [6].
- If an effort is made to improve one quality factor, another quality factor may be degraded. For example, if an effort is made to make a software product testable, the efficiency of the software is likely to go down. To make code testable, programmers may not be able to write compact code.
- Moreover, if we are interested in making a product portable, the code must

<!-- p.561 -->
- 17.2 MCCALL'S QUALITY FACTORS AND CRITERIA
TABLE 17.3
- McCall's Quality Criteria
Quality Criteria
- Definition
Access audit
- Ease with which software and data can be checked for compliance with standards or other requirements
Access control
- Provisions for control and protection of the software and data
Accuracy
- Precision of computations and output
Communication commonality
- Degree to which standard protocols and interfaces are used
Completeness
- Degree to which a full implementation of the required functionalities has been achieved
Communicativeness
- Ease with which inputs and outputs can be assimilated
Conciseness
- Compactness of the source code, in terms of lines of code
Consistency
- Use of uniform design and implementation techniques and notation throughout a project
Data commonality
- Use of standard data representations
Error tolerance
- Degree to which continuity of operation is ensured under adverse conditions
Execution efficiency
- Run time efficiency of the software
Expandability
- Degree to which storage requirements or software functions can be expanded
Generality
- Breadth of the potential application of software components
Hardware independence
- Degree to which the software is dependent on the underlying hardware
Instrumentation
- Degree to which the software provides for measurement of its use or identification of errors
Modularity
- Provision of highly independent modules
Operability
- Ease of operation of the software
Self-documentation
- Provision of in-line documentation that explains implementation of components
Simplicity
- Ease with which the software can be understood.
Software system independence
- Degree to which the software is independent of its software environment—nonstandard language constructs, operating system, libraries, database management system, etc.
Software efficiency
- Run time storage requirements of the software
Traceability
- Ability to link software components to requirements
Training
- Ease with which new users can use the system
Source: From ref. 6.
- be written in such a manner that it is easily understandable, and, hence, code need not be in a compact form. An effort to make code portable is likely to reduce its efficiency. In fact, attempts to improve integrity, usability, maintainability, testability, flexibility, portability, reusability, and interoperability will reduce the efficiency of a software system.
- Some quality factors positively impact others. For example, an effort to enhance the correctness of a system will increase its reliability. As another

<!-- p.562 -->
- SOFTWARE QUALITY example, an effort to enhance the testability of a system will improve its maintainability.

#### Quality Metrics
The high-level quality factors cannot be measured directly. For example, we cannot directly measure the testability of a software system. Neither can testability be expressed in "yes" or "no" terms. Instead, the degree of testability can be assessed by associating with testability a few quality metrics, namely, simplicity, instrumentation, self-descriptiveness, and modularity. A quality metric is a measure that captures some aspect of a quality criterion. One or more quality metrics should be associated with each criterion. The metrics can be derived as follows:
- Formulate a set of relevant questions concerning the quality criteria and seek a "yes" or "no" answer for each question.
- Divide the number of "yes" answers by the number of questions to obtain a value in the range of 0 to 1. The resulting number represents the intended quality metric.
For example, we can ask the following question concerning the self-descriptiveness of a product: Is all documentation written clearly and simply such that procedures, functions, and algorithms can be easily understood? Another question concerning self-descriptiveness is: Is the design rationale behind a module clearly understood?
Different questions can have different degrees of importance in the computation of a metric, and, therefore, individual "yes" answers can be differently weighted in the above computation.
- The above way of computing the value of a metric is highly subjective. The degree of subjectivity varies significantly from question to question in spite of the fact that all the responses are treated equally. It is difficult to combine different metrics to get a measure of a higher level quality factor. In addition, for some questions it is more meaningful to consider a response on a richer measurement scale. For example, the question "Is the design of a software system simple?" needs to be answered on a multiple ordinal scale to reflect a variety of possible answers, rather than a yes-or-no answer.
- Similarly, one cannot directly measure the reliability of a system. However, the number of distinct failures observed so far is a measure of the initial reliability of the system. Moreover, the time gap between observed failures is treated as a measure of the reliability of a system.

#### ISO 9126 QUALITY CHARACTERISTICS
There has been international collaboration among experts to define a general framework for software quality. An expert group, under the aegis of the ISO, standardized a software quality document, namely, ISO 9126, which defines six broad, independent categories of quality characteristics as follows:

<!-- p.563 -->
- 17.3 ISO 9126 QUALITY CHARACTERISTICS
- Functionality: A set of attributes that bear on the existence of a set of func- tions and their specified properties. The functions are those that satisfy stated or implied needs.
- Reliability: A set of attributes that bear on the capability of software to maintain its performance level under stated conditions for a stated period of time.
- Usability: A set of attributes that bear on the effort needed for use and on the individual assessment of such use by a stated or implied set of users.
- Efficiency: A set of attributes that bear on the relationship between the software's performance and the amount of resource used under stated conditions.
- Maintainability: A set of attributes that bear on the effort needed to make specified modifications (which may include corrections, improvements, or adaptations of software to environmental changes and changes in the requirements and functional specifications).
- Portability: A set of attributes that bear on the ability of software to be trans- ferred from one environment to another (this includes the organizational, hardware or, software environment).
The ISO 9126 standard includes an example quality model, as shown in Figure 17.2, that further decomposes the quality characteristics into more concrete subcharacteristics. For example, the maintainability characteristic has been decomposed into four subcharacteristics, namely, analyzability, changeability, stability, and testability. The decomposition shown in Figure 17.2 is just a sample model—and not a universal one. The 20 subcharacteristics of Figure 17.2 are defined as follows:
- Suitability: The capability of the software to provide an adequate set of functions for specified tasks and user objectives.
- Accuracy: The capability of the software to provide the right or agreed-upon results or effects.
- Interoperability: The capability of the software to interact with one or more specified systems.
- Security: The capability of the software to prevent unintended access and resist deliberate attacks intended to gain unauthorized access to confiden- tial information or to make unauthorized modifications to information or to the program so as to provide the attacker with some advantage or so as to deny service to legitimate users.
- Maturity: The capability of the software to avoid failure as a result of faults in the software.
- Fault Tolerance: The capability of the software to maintain a specified level of performance in case of software faults or of infringement of its specified interface.
- Recoverability: The capability of the software to reestablish its level of per- formance and recover the data directly affected in the case of a failure.

<!-- p.564 -->
- SOFTWARE QUALITY
Quality characteristic
- Quality subcharacteristics
- Suitability
- Accuracy
- Functionality
- Interoperability
- Security
- Maturity
- Reliability
- Fault tolerance
- Recoverability
- Understandability
- Usability
- Learnability
- Operability
- Time behavior
- Efficiency
- Resource behavior
- Analyzability
- Changeability
- Maintainability
- Stability
- Testability
- Adaptability
- Installability
- Portability
- Conformance
- Replaceability
Figure 17.2
- ISO 9126 sample quality model refines standard's features into subcharacteristics. (From ref. 4. © 1996 IEEE.)

<!-- p.565 -->
- 17.3 ISO 9126 QUALITY CHARACTERISTICS
- Understandability: The capability of the software product to enable the user to understand whether the software is suitable, and how it can be used for particular tasks and conditions of use.
- Learnability: The capability of the software product to enable the user to learn its applications.
- Operability: The capability of the software product to enable the user to operate and control it.
- Attractiveness: The capability of the software product to be liked by the user.
- Time Behavior: The capability of the software to provide appropriate response and processing times and throughput rates when performing its function under stated conditions.
- Resource Utilization: The capability of the software to use appropriate resources in an appropriate time when the software performs its function under stated condition.
- Analyzability: The capability of the software product to be diagnosed for deficiencies or causes of failures in the software or for the parts to be modified to be identified.
- Changeability: The capability of the software product to enable a specified modification to be implemented.
- Stability: The capability of the software to minimize unexpected effects from modifications of the software.
- Testability: The capability of the software product to enable modified soft- ware to be validated.
- Adaptability: The capability of the software to be modified for different spec- ified environments without applying actions or means other than those provided for this purpose for the software considered.
- Installability: The capability of the software to be installed in a specified environment.
- Coexistence: The capability of the software to coexist with other independent software in a common environment sharing common resources.
- Replaceability: The capability of the software to be used in place of other specified software in the environment of that software.
Organizations must define their own quality characteristics and subcharacteristics after a fuller understanding of their needs. In other words, organizations must identify the level of the different quality characteristics they need to satisfy within their context of software development. Reaching an ideally best quality level from the present one is a gradual process. Therefore, it is important to understand the need for moving on to the next achievable step toward the highest level—the ideally best level.
- At this point it is useful to compare McCall's quality model with the ISO 9126 model. Since the two models focus on the same abstract entity, namely, software quality, it is natural that there are many similarities between the two models. What

<!-- p.566 -->
- SOFTWARE QUALITY is called quality factor in McCall's model is called quality characteristic in the
ISO 9126 model. The following high-level quality factors/characteristics are found in both models: reliability, usability, efficiency, maintainability, and portability.
However, there are several differences between the two models as explained in the following:
- The ISO 9126 model emphasizes characteristics visible to the users, whereas the McCall model considers internal qualities as well. For example, reusability is an internal characteristic of a product. Product developers strive to produce reusable components, whereas its impact is not perceived by customers.
- In McCall's model, one quality criterion can impact several quality factors, whereas in the ISO 9126 model, one subcharacteristic impacts exactly one quality characteristic.
- A high-level quality factor, such as testability, in the McCall model is a low-level subcharacteristic of maintainability in the ISO 9126 model.
Following are a few concerns with the quality models [4]:
- There is no consensus about what high-level quality factors are most impor- tant at the top level. McCall et al. suggest 11 high-level quality factors, whereas the ISO 9126 standard defines only 6 quality characteristics. Some of the quality factors in the McCall model are more important to developers.
- For example, reusability and interoperability are important to developers.
- However, the ISO 9126 model just considers the product.
- There is no consensus regarding what is a top-level quality factor/ characteristic and what is a more concrete quality criterion/subcharacte- ristic. These days many applications run on computer and communications networks. However, interoperability is not an independent, top-level quality characteristic in the ISO 9126 model. It is not clear why interoperability is a part of functionality. The absence of a rationale makes it difficult to follow a prescribed quality model.

#### ISO 9000:2000 SOFTWARE QUALITY STANDARD
There are ongoing efforts at the international level for standardizing different aspects of computer communications and software development. Standardization has been particularly successful in the field of computer networking and wireless communications. For example, the collaborative work of the Internet Engineering
Task Force (IETF) has been the key to the proliferation of the Internet. Similarly, standardization efforts from the IEEE have led to the successful development of the local area network (LAN) standard, namely the IEEE 802.3 standard, and the wireless local area network (WLAN) standards, namely IEEE 802.11a/b/g.
- In spite of the positive consequence of standardization in the field of communications, standardization in software development is met with mixed reactions.

<!-- p.567 -->
- 17.4 ISO 9000:2000 SOFTWARE QUALITY STANDARD
On the one hand, the main argument against standardization is that it curtails individual drive to be innovative. On the other hand, standards reduce the activity of reinventing the same, or similar, processes for development and quality assurance.
Repeatability of processes is a key benefit emanating from standardization—and repeatability reduces the cost of software development and produces a base quality level of software products.
- The ISO has developed a series of standards, collectively known as the ISO
9000. The ISO was founded in 1946, and it is based in Geneva, Switzerland. It develops and promotes international standards in the field of quality assurance and quality management. The ISO 9000 standards are generally applicable to all tangible products manufactured with human endeavor, say, from spices to software—Even some brands of spice and rice used in everyday cooking are claimed to be ISO
9000 certified. The ISO 9000 standards are reviewed and updated from time to time, once every 5–8 years. The latest ISO 9000 standards released in the year
2000 are referred to as ISO 9000:2000. There are three components of the ISO
9000:2000 standard as follows:
- ISO 9000: Fundamentals and vocabulary [7]
- ISO 9001: Requirements [8]
- ISO 9004: Guidelines for performance improvements [9]
At this point we remind the reader that ISO 9002 and ISO 9003 were parts of
ISO 9000:1994, but these are no longer parts of ISO 9000:2000. ISO 9002 dealt with the quality system model for quality assurance in production and installation, whereas ISO 9003 dealt with the quality system model for quality assurance in final inspection and testing.

#### ISO 9000:2000 Fundamentals
The ISO 9000:2000 standard is based on the following eight principles:
- Principle 1. Customer Focus: Success of an organization is highly depen- dent on satisfying the customers. An organization must understand its customers and their needs on a continued basis. Understanding the cus- tomers helps in understanding and meeting their requirements. It is not enough to just meet customer requirements. Rather, organizations must make an effort to exceed customer expectations. By understanding the cus- tomers, one can have a better understanding of their real needs and their unstated expectations. People in different departments of an organization, such as marketing, software development, testing, and customer support, must capture the same view of the customers and their requirements. An example of customer focus is to understand how they are going to use a system. By accurately understating how customers are going to use a system, one can produce a better user profile.
- Principle 2. Leadership: Leaders set the direction their organization should take, and they must effectively communicate this to all the people involved in the process. All the people in an organization must

<!-- p.568 -->
- SOFTWARE QUALITY have a coherent view of the organizational direction. Without a good understanding of the organizational direction, employees will find it difficult to know where they are heading. Leaders must set challenging but realistic goals and objectives. Employee contribution should be recognized by the leaders. Leaders create a positive environment and provide support for the employees to collectively realize the organizational goal. They reevaluate their goals on a continual basis and communicate the findings to the staff.
- Principle 3. Involvement of People: In general, organizations rely on people. People are informed of the organizational direction, and they are involved at all levels of decision making. People are given an opportunity to develop their strength and use their abilities. People are encouraged to be creative in performing their tasks.
- Principle 4. Process Approach: There are several advantages to perform- ing major tasks by using the concept of process. A process is a sequence of activities that transform inputs to outputs. Organizations can prepare a plan in the form of allocating resources and scheduling the activities by making the process defined, repeatable, and measurable. Consequently, the organization becomes efficient and effective. Continuous improvement in processes leads to improvement in efficiency and effectiveness.
- Principle 5. System Approach to Management: A system is an interact- ing set of processes. A whole organization can be viewed as a system of interacting processes. In the context of software development, we can iden- tify a number of processes. For example, gathering customer requirements for a project is a distinct process involving specialized skills. Similarly, designing a functional specification by taking the requirements as input is another distinct process. There are simultaneous and sequential processes being executed in an organization. At any time, people are involved in one or more processes. A process is affected by the outcome of some other processes, and, in turn, it affects some other processes in the organization.
- It is important to understand the overall goal of the organization and the individual subgoals associated with each process. For an organization as a whole to succeed in terms of effectiveness and efficiency, the interactions among processes must be identified and analyzed.
- Principle 6. Continual Improvement: Continual improvement means that the processes involved in developing, say, software products are reviewed on a periodic basis to identify where and how further improvements in the processes can be effected. Since no process can be a perfect one to begin with, continual improvement plays an important role in the success of organizations. Since there are independent changes in many areas, such as customer views and technologies, it is natural to review the processes and seek improvements. Continual process improvements result in lower cost of production and maintenance. Moreover, continual improvements lead to less differences between the expected behavior and actual behavior

<!-- p.569 -->
- 17.4 ISO 9000:2000 SOFTWARE QUALITY STANDARD of products. Organizations need to develop their own policies regarding when to start a process review and identify the goals of the review.
- Principle 7. Factual Approach to Decision Making: Decisions may be made based on facts, experience, and intuition. Facts can be gathered by using a sound measurement process. Identification and quantification of parameters are central to measurement. Once elements are quantified, it becomes easier to establish methods to measure those elements. There is a need for methods to validate the measured data and make the data available to those who need it. The measured data should be accurate and reliable.
- A quantitative measurement program helps organizations know how much improvement has been achieved due to a process improvement.
- Principle 8. Mutually Beneficial Supplier Relationships: Organizations rarely make all the components they use in their products. It is a common practice for organizations to procure components and subsystems from third parties. An organization must carefully choose the suppliers and make them aware of the organization's needs and expectations. The performance of the products procured from outside should be evaluated, and the need to improve their products and processes should be communicated to the sup- pliers. A mutually beneficial, cooperative relationship should be maintained with the suppliers.

#### ISO 9001:2000 Requirements
In this section, we will briefly describe five major parts of the ISO 9001:2000. For further details, we refer the reader to reference 8. The five major parts of the ISO
9001:2000, found in parts 4–8, are presented next.
- The concept of a quality management system

**Part 4: Systemic Requirements** (QMS) is the core of part 4 of the ISO 2001:2000 document. A quality management system is defined in terms of quality policy and quality objectives. In the software development context, an example of a quality policy is to review all work products by at least two skilled persons. Another quality policy is to execute all the test cases for at least two test cycles during system testing. Similarly, an example of a quality objective is to fix all defects causing a system to crash before release. Mechanisms are required to be defined in the form of processes to execute the quality policies and achieve the quality objectives. Moreover, mechanisms are required to be defined to improve the quality management system. Activities to realize quality policies and achieve quality objectives are defined in the form of interacting quality processes. For example, requirement review can be treated as a distinct process.
Similarly, system-level testing is another process in the quality system. Interaction between the said processes occur because of the need to make all requirements testable and the need to verify that all requirements have indeed been adequately tested. Similarly, measurement and analysis are important processes in modern-day software development. Improvements in an existing QMS is achieved by defining a measurement and analysis process and identifying areas for improvements.

<!-- p.570 -->
- SOFTWARE QUALITY
- Documentation is an important part of a QMS. There is no QMS without proper documentation. A QMS must be properly documented by publishing a quality manual. The quality manual describes the quality policies and quality objectives.
Procedures for executing the QMS are also documented. As a QMS evolves by incorporating improved policies and objectives, the documents must accordingly be controlled. A QMS document must facilitate effective and efficient planning, execution, and management of organizational processes. Records generated as a result of executing organizational processes are documented and published to show evidence that various ISO 9001:2000 requirements have been met. All process details and organizational process interactions are documented. Clear documentation is key to understanding how one process is influenced by another. The documentation part can be summarized as follows:
- Document the organizational policies and goals. Publish a vision of the organization.
- Document all quality processes and their interrelationship.
- Implement a mechanism to approve documents before they are distributed.
- Review and approve updated documents.
- Monitor documents coming from suppliers.
- Document the records showing that requirements have been met.
- Document a procedure to control the records.
- The concept of quality cannot be dealt

**Part 5: Management Requirements** with in bits and pieces by individual developers and test engineers. Rather, upper management must accept the fact that quality is an all-pervasive concept. Upper management must make an effort to see that the entire organization is aware of the quality policies and quality goals. This is achieved by defining and publishing a
QMS and putting in place a mechanism for its continual improvement. The QMS of the organization must be supported by upper management with the right kind and quantity of resources. The following are some important activities for upper management to perform in this regard:
- Generate an awareness for quality to meet a variety of requirements, such as customer, regulatory, and statutory.
- Develop a QMS by identifying organizational policies and goals concerning quality, developing mechanisms to realize those policies and goals, and allocating resources for their implementations.
- Develop a mechanism for continual improvement of the QMS.
- Focus on customers by identifying and meeting their requirements in order to satisfy them.
- Develop a quality policy to meet the customers' needs, serve the organi- zation itself, and make it evolvable with changes in the marketplace and new developments in technologies.

<!-- p.571 -->
- 17.4 ISO 9000:2000 SOFTWARE QUALITY STANDARD
- Deal with the quality concept in a planned manner by ensuring that quality objectives are set at the organizational level, quality objectives support quality policy, and quality objectives are measurable.
- Clearly define individual responsibilities and authorities concerning the implementation of quality policies.
- Appoint a manager with the responsibility and authority to oversee the implementation of the organizational QMS. Such a position gives clear visibility of the organizational QMS to the outside world, namely, to the customers.
- Communicate the effectiveness of the QMS to the staff so that the staff is in a better position to conceive improvements in the existing QMS model.
- Periodically review the QMS to ensure that it is an effective one and it adequately meets the organizational policy and objectives to satisfy the customers. Based on the review results and changes in the marketplace and technologies, actions need to be taken to improve the model by setting better policies and higher goals.
- Resources are key to achieving organizational

**Part 6: Resource Requirements** policies and objectives. Statements of policies and objectives must be backed up with allocation of the right kind and quantity of resources. There are different kinds of resources, namely, staff, equipment, tool, financial, and building, to name the major ones. Typically, different resources are controlled by different divisions of an organization. In general, resources are allocated to projects on a need basis. Since every activity in an organization needs some kind of resources, the resource management processes interact with other kinds of processes. The important activities concerning resource management are as follows:
- Identify and provide resources required to support the organizational qual- ity policy in order to realize the quality objectives. Here the key factor is to identify resources to be able to meet—and even exceed–customer expectations.
- Allocate quality personnel resources to projects. Here, the quality of per- sonnel is defined in terms of education, training, experience, and skills.
- Put in place a mechanism to enhance the quality level of personnel. This can be achieved by defining an acceptable, lower level of competence.
- For personnel to be able to move up to the minimum acceptable level of competence, it is important to identify and support an effective training program. The effectiveness of the training program must be evaluated on a continual basis.
- Provide and maintain the means, such as office space, computing needs, equipment needs, and support services, for successful realization of the organizational QMS.
- Manage a work environment, including physical, social, psychological, and environmental factors, that is conducive to producing efficiency and effec- tiveness in "people" resources.

<!-- p.572 -->
- SOFTWARE QUALITY
- This part deals with processes that trans-

**Part 7: Realization Requirements** form customer requirements into products. The reader may note that not much has changed from ISO 9001:1994 to ISO 9001:2000 in the realization part. The key elements of the realization part are as follows:
- Develop a plan to realize a product from its requirements. The important elements of such a plan are identification of the processes needed to develop a product, sequencing the processes, and controlling the processes. Product quality objectives and methods to control quality during development are identified during planning.
- To realize a product for a customer, much interaction with the customer is necessary to understand and capture the requirements. Capturing require- ments for a product involves identifying different categories of require- ments, such as requirements generated by the customers, requirements necessitated by the product's use, requirements imposed by external agen- cies, and requirements deemed to be useful to the organization itself.
- Review the customers' requirements before committing to the project.
- Requirements that are not likely to be met should be rejected in this phase.
- Moreover, develop a process for communicating with the customers. It is important to involve the customers in all phases of product development.
- Once requirements are reviewed and accepted, product design and devel- opment take place:
- Product design and development start with planning: Identify the stages of design and development, assign various responsibilities and authorities, manage interactions between different groups, and update the plan as changes occur.
- Specify and review the inputs for product design and development.
- Create and approve the outputs of product design and development. Use the outputs to control product quality.
- Periodically review the outputs of design and development to ensure that progress is being made.
- Perform design and development verifications on their outputs.
- Perform design and development validations.
- Manage the changes effected to design and development: Identify the changes, record the changes, review the changes, verify the changes, validate the changes, and approve the changes.
- Follow a defined purchasing process by evaluating potential suppliers based on a number of factors, such as ability to meet requirements and price, and verify that a purchased product meets its requirements.
- Put in place a mechanism and infrastructure for controlling production.
- This includes procedures for validating production processes, procedures for identifying and tracking both concrete and abstract items, procedures

<!-- p.573 -->
- 17.4 ISO 9000:2000 SOFTWARE QUALITY STANDARD for protecting properties supplied by outside parties, and procedures for preserving organizational components and products.
- Identify the monitoring and measuring needs and select appropriate devices to perform those tasks. It is important to calibrate and maintain those devices. Finally, use those devices to gather useful data to know that the products meet the requirements.
- This part is concerned with measurement,

**Part 8: Remedial Requirements** analysis of measured data, and continual improvement. Measurement of performance indicators of processes allows one to determine how well a process is performing. If it is observed that a process is performing below the desired level, then corrective action can be taken to improve the performance of the process. Consider the following example. We find out the sources of defects during system-level testing and count, for example, those introduced in the design phase. If too many defects are found to be introduced in the design phase, actions are required to be taken to reduce the defect count. For instance, an alternative design review technique can be introduced to catch the defects in the design phase. In the absence of measurement it is difficult to make an objective decision concerning process improvement. Thus, measurement is an important activity in an engineering discipline. Part 8 of the ISO 9001:2000 addresses a wide range of performance measurement needs as explained in the following:
- The success of an organization is largely determined by the satisfaction of its customers. Thus, the standard requires organizations to develop methods and procedures for measuring and tracking the customer's satisfaction level on an ongoing basis. For example, the number of calls to the help line of an organization can be considered as a measure of customer satisfaction—too many calls is a measure of less customer satisfaction.
- An organization needs to plan and perform internal audits on a regular basis to track the status of the organizational QMS. An example of an internal audit is to find out whether or not personnel with adequate edu- cation, experience, and skill have been assigned to a project. An internal audit needs to be conducted by independent auditors using a documented procedure. Corrective measures are expected to be taken to address any deficiency discovered by the auditors.
- The standard requires that both processes, including QMS processes, and products be monitored using a set of key performance indicators. An example of measuring product characteristics is to verify whether or not a product meets its requirements. Similarly, an example of measuring pro- cess characteristics is to determine the level of modularity of a software system.
- As a result of measuring product characteristics, it may be discovered that a product does not meet its requirements. Organizations need to ensure that such products are not released to the customers. The causes of the differ- ences between an expected product and the real one need to be identified.

<!-- p.574 -->
- SOFTWARE QUALITY
- The standard requires that the data collected in the measurement processes are analyzed for making objective decisions. Data analysis is performed to determine the effectiveness of the QMS, impact of changes made to the QMS, level of customer satisfaction, conformance of products to their requirements, and performance of products and suppliers.
- We expect that products have defects, since manufacturing processes may not be perfect. However, once it is known that there are defects in prod- ucts caused by deficiencies in the processes used, efforts must be made to improve the processes. Process improvement includes both corrective actions and preventive actions to improve the quality of products.

#### SUMMARY
The concept of software quality is very broad, and, therefore, it is useful to look at it from different viewpoints. In 1984, Garvin [1] analyzed the concept of quality—of products in general, not specifically software products—from five viewpoints, namely, transcendental view, user view, manufacturing view, product view, and value-based view. In the transcendental view, quality is something that can be perceived only through experience. The user's view concerns to what extent the product meets user needs and expectations. According to the manufacturing view, quality is perceived through conformance to a manufacturing process. According to the product view, good internal qualities of a product translates into good external qualities of products. The value-based view concerns how much a user is willing to pay for a certain level of quality.
- It is useful to measure quality for three reasons. First, measurement allows us to develop baselines for quality. Second, since quality improvement has an associated cost, it is important to know how much quality improvement is achieved for a certain cost. Finally, it is useful to know the present level of quality so that further improvement can be planned.
- Gilb's technique [5] for quality measurement, stated in the following, is useful in measuring quality factors which are not amenable to direct measurement:
The quality concept is successively broken down into its component parts until each component can be expressed in terms of some directly measurable attributes.
- Measuring the manufacturing view is easier. The two widely used metrics are defect count and rework cost. The first metric refers to how many defects have been detected, whereas the second metric refers to how much it costs to fix the known defects. A defect count can be analyzed to give us a better idea about the development process. For example, each defect can be traced to a phase of the software development process where the defect got introduced. Improvements should be made to the phases where a large fraction of the defects get introduced. Similarly, improvements should be made to the phases where critical defects are introduced. A second example of analyzing defect count is to identify the modules containing a large number of defects. A third example of analyzing defect count is separating defects detected during development from those detected

<!-- p.575 -->
- 17.5 SUMMARY during operation. If a large number of defects are found during operation, one can conclude that the test process needs much improvement. A fourth example of using defect count is to be able to compare different modules in terms of defect density.
- Similarly, rework cost can be analyzed in two parts: prerelease rework cost and postrelease rework cost. The prerelease rework cost is a measure of development efficiency, whereas the postrelease rework cost is a measure of the delivered quality of the system.
- Another concept of software quality, commonly known as McCall's quality factors, was proposed by McCall, Richards, and Walters in 1977 [6]. They studied the concept of software quality in terms of quality factors and quality criteria. A quality criterion is an attribute of a quality factor. McCall et al. identified
23 quality criteria. Some examples of quality criteria are modularity, traceability, simplicity, and completeness. In a nutshell, a quality factor represents a behavioral characteristic of a system, and McCall et al. suggested 11 quality factors:
correctness, reliability, efficiency, integrity, usability, maintainability, testability, flexibility, portability, reusability, and interoperability. The 11 quality factors are categorized into three classes: product operation, product revision, and product transition. Product operation concerns correctness, reliability, efficiency, integrity, and usability. Product revision concerns maintainability, testability, and flexibility.
Product transition concerns portability, reusability, and interoperability.
- A global initiative for understanding the concept of software quality has been performed by experts around the world. Their collaborative effort has led to the standardization of the quality concept by the ISO in the form of documents ISO
9126 and ISO 9000:2000. The document ISO 9126 is about quality characteristics, whereas the ISO 9000:2000 document is a quality assurance standard. What is called quality factor in the McCall model is called quality characteristic in the
ISO 9126 model. However, there are several differences between the two models.
The ISO 9126 model focuses on characteristics visible to the users, whereas the
McCall model emphasizes internal quality as well.
- It is useful to note a few concerns about the quality models discussed in this chapter. There is no consensus about what high-level quality factors are most important at the top level. Moreover, there is no consensus about what is a top-level quality factor and what is a low-level, that is, concrete, quality attribute/subcharacteristic.
- There are three components of the ISO 9000:2000 standard, namely, ISO
9000, ISO 9001, and ISO 9004. The ISO 9000 document is about fundamentals and vocabulary, the ISO 9001 document is about requirements, and the ISO 9004 document contains guidelines for performance improvements.
- The ISO 9000 document is based on eight principles: customer focus, leadership, involvement of people, process approach, system approach to management, continual improvement, factual approach to decision making, and mutually beneficial supplier relationships. The ISO 9001 document deals with the following five kinds of requirements: systemic requirements, management requirements, resource requirements, realization requirements, and remedial requirements.

<!-- p.576 -->
- SOFTWARE QUALITY

#### LITERATURE REVIEW
Several books and articles have been written about software quality assurance and quality models. The January 1996 issue of IEEE Software was devoted to software quality. The special issue presents a few papers addressing the following topics:
contribution of standards to product quality, quality outcomes in terms of business value, support for quality-based design and inspection, software quality in consumer electronics, and a case study of early quality prediction in telecommunications systems.
- In the book Inroads to Software Quality [10], Jarvis and V Crandall focus on two approaches to quality assurance. The first approach is to use quality-oriented methods such as total quality management, ISO 9000, and SEI CMM levels. Their second approach is based on the idea of building quality into deliverables at the outset and throughout product development.
- In the book Software Quality Assurance: Principles and Practice [11], Godbole presents quality assurance principles and practice in a comprehensive manner.
The book puts much emphasis on planning for quality assurance, product quality and process quality, software testing, inspection and walkthrough, and quality improvement models, such as the ISO 9000 and CMM models.
- In the book Software Quality Assurance [12], Galin presents a comprehensive overview of software quality and software quality assurance (SQA). Additional topics covered in Galin's book are different components of a software quality assurance system, such as SQA architecture, preproject software quality components, SQA components in the project life cycle, software quality infrastructure components, and management components of software quality. For example, contract review and development and quality plans are preproject software quality components.
Similarly, reviews and software testing strategies are project life-cycle components. Examples of infrastructure components are procedures and work instructions and staff training. Some management components of software quality are project progress control and software quality metrics. An example component of standards, certification, and evaluation is quality management using ISO 9000 and CMM.

#### REFERENCES
1. D. A. Garvin. What Does "Product Quality" Really Mean? Sloan Management Review, Fall 1984,
- pp. 25–43.
2. M. Paulk, B. Curtis, M. B. Chrissis, and C. V. Weber. Capability Maturity Model, Version 1.1.
- IEEE Software, July 1993, pp. 18–27.
3. M. Paulk, B. Curtis, M. B. Chrissis, and C. V. Weber. How ISO 9001 Compares with the CMM.
- IEEE Software, January 1995, pp. 74–83.
4. B. Kitchenham and S. L. Pfleeger. Software Quality: The Elusive Target. IEEE Software, January
- 1996, pp. 12–21.
5. T. Gilb. Principles of Software Engineering Management. Addison-Wesley, Reading, MA, 1987.
6. J. A. McCall, P. K. Richards, and G. F. Walters. Factors in Software Quality, Vol. 1, ADA 049014.
- National Technical Information Service, >Springfield, VA, 1977.
7. International Organization for Standardization (ISO). Quality management systems—fundamentals
- and Vocabulary, ISO 9000:2000. ISO, Geneva, December 2000.

<!-- p.577 -->
- REFERENCES
8. International Organization for Standardization (ISO). Quality Management Systems—Require-
- ments, ISO 9001:2000. ISO, Geneva, December 2000.
9. International Organization for Standardization (ISO). Quality Management Systems–Guidelines for
- Performance Improvements, ISO 9004:2000. ISO, Geneva, December 2000.
10. A. Jarvis and V. Crandall. Inroads to Software Quality. Prentice-Hall, Englewood Cliffs, NJ, 1997.
11. N. S. Godbole. Software Quality Assurance. Alpha Science International, Pangbourne, UK, 2004.
12. D. Galin. Software Quality Assurance. Addison-Wesley, Reading, MA, 2005.

**Exercises**
1. Briefly explain the five different views of software quality.
2. Briefly explain how one can measure the user's view of software quality.
3. Briefly explain how one can measure the manufacturer's view of software
- quality.
4. Briefly explain McCall's quality factors and quality criteria.
5. Briefly explain McCall's categorization of quality factors into three quality
- criteria.
6. Briefly explain the ISO 9126 quality characteristics.
7. Compare McCall's quality model with the ISO 9126 quality model.
8. State some difficulties in applying the McCall and ISO 9126 quality models.
9. Briefly explain the ISO 9000:2000 (Fundamental) document for quality assur-
- ance.
10. Briefly explain the ISO 9001:2000 (Requirements) document for quality assur-
- ance.
