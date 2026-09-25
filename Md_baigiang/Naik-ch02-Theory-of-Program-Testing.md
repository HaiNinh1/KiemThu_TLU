# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 2: Theory of Program Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 63–82 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.63 -->

#### Theory of Program Testing
- He who loves practice without theory is like the sailor who boards [a] ship without a rudder and compass and never knows where he may cast.
- — Leonardo da Vinci

#### BASIC CONCEPTS IN TESTING THEORY
The idea of program testing is as old as computer programming. As computer programs got larger and larger since their early days in the 1960s, the need for eliminating defects from them in a systematic manner received more attention.
Both the research community and the practitioners became more deeply involved in software testing. Thus, in the 1970s, a new field of research called testing theory emerged. Testing theory puts emphasis on the following:
- Detecting defects through execution-based testing
- Designing test cases from different sources, namely, requirement specifi- cation, source code, and the input and output domains of programs
- Selecting a subset of test cases from the set of all possible test cases [1, 2]
- Effectiveness of the test case selection strategy [3–5]
- Test oracles used during testing [6, 7]
- Prioritizing the execution of the selected test cases [8]
- Adequacy analysis of test cases [9–15]
- A theoretical foundation of testing gives testers and developers valuable insight into software systems and the development processes. As a consequence, testers design more effective test cases at a lower cost. While considering testing theory, there may be a heightened expectation that it lets us detect all the defects in a computer program. Any testing theory must inherit the fundamental limitation of testing. The limitation of testing has been best articulated by Dijkstra: Testing can only reveal the presence of errors, never their absence [16]. In spite of the
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.64 -->
- THEORY OF PROGRAM TESTING said limitation, testing remains as the most practical and reliable method for defect detection and quality improvement.
- In this chapter, three well-known testing theories are discussed. These are
Goodenough and Gerhart's theory [17], Weyuker and Ostrand's theory [18], and
Gourlay's theory [19]. Goodenough and Gerhart introduced some key concepts such as an ideal test, reliability and validity of a test, test selection criteria, thorough test, and five categories of program errors. Weyuker and Ostrand refined some of the above ideas in the form of uniformly reliable criterion, uniformly valid criterion, and uniformly ideal test. Gourlay introduced the concept of a test system and a general method for comparing different test methods.

#### THEORY OF GOODENOUGH AND GERHART
Goodenough and Gerhart published a seminal paper [17] in 1975 on test data selection. This paper gave a fundamental testing concept, identified a few types of program errors, and gave a theory for selecting test data from the input domain of a program. Though this theory is not without critiques, it is widely quoted and appreciated in the research community of software testing.

#### Fundamental Concepts
Let D be the input domain of a program P. Let T ⊆D. The result of executing P with input d ∈D is denoted by P(d) (Figure 2.1):
- OK(d): Define a predicate OK(d) which expresses the acceptability of result
- P(d). Thus, OK(d) = true if and only if P(d) is an acceptable outcome.
- SUCCESSFUL(T): For a given T ⊆D, T is a successful test, denoted by
- SUCCESSFUL(T), if and only if, ∀t ∈T, OK(t). Thus, SUCCESS-
- FUL(T) = true if and only if, ∀t ∈T, OK(t).
- Ideal Test: T constitutes an ideal test if
- OK(t) ∀t ∈T ⇒OK(d) ∀d ∈D
- An ideal test is interpreted as follows. If from the successful execution of a sample of the input domain we can conclude that the program con- tains no errors, then the sample constitutes an ideal test. Practitioners may
Input domain D
- P(d)
- Program
- P
- T
Figure 2.1
- Executing a program with a subset of the input domain.

<!-- p.65 -->
- 2.2 THEORY OF GOODENOUGH AND GERHART loosely interpret "no error" as "not many errors of severe consequences."
- The validity of the above definition of an ideal test depends on how "thor- oughly" T exercises P. Some people equate thorough test with exhaustive or complete test, in which case T = D.
- COMPLETE(T, C): A thorough test T is defined to be one satisfying COM-
- PLETE(T,C), where COMPLETE is a predicate that defines how some test selection criteria C is used in selecting a particular set of test data T from D. COMPLETE(T, C) will be defined in a later part of this section.
- Essentially, C defines the properties of a program that must be exercised to constitute a thorough test.
- Reliable Criterion: A selection criterion C is reliable if and only if either every test selected by C is successful or no test selected is successful.
- Thus, reliability refers to consistency.
- Valid Criterion: A selection criterion C is valid if and only if whenever P is incorrect C selects at least one test set T which is not successful for P.
- Thus, validity refers to the ability to produce meaningful results.
- (∃T ⊆D)(COMPLETE(T, C) ∧RELIABLE(C) ∧

**Fundamental**
- Theorem.
VALID(C) ∧SUCCESSFUL(T )) ⇒(∀d ∈D)OK(d)
Proof.
- Let P be a program and D be the set of inputs for P. Let d be a member of D. We assume that P fails on input d. In other words, the actual outcome of executing P with input d is not the same as the expected outcome. In the form of our notation, ¬OK(d) is true. VALID(C) implies that there exists a complete set of test data T such that ¬SUCCESSFUL(T). RELIABLE(C) implies that if one complete test fails, all tests fail. However, this leads to a contradiction that there exists a complete test that is successfully executed.
- One may be tempted to find a reliable and valid criterion, if it exists, so that all faults can be detected with a small set of test cases. However, there are several difficulties in applying the above theory, as explained in the following:
- Since faults in a program are unknown, it is impossible to prove the reli- ability and validity of a criterion. A criterion is guaranteed to be both reliable and valid if it selects the entire input domain D. However, this is undesirable and impractical.
- Neither reliability nor validity is preserved during the debugging process, where faults keep disappearing.
- If the program P is correct, then any test will be successful and every selection criterion is reliable and valid.
- If P is not correct, there is in general no way of knowing whether a criterion is ideal without knowing the errors in P.

<!-- p.66 -->
- THEORY OF PROGRAM TESTING

#### Theory of Testing
Let D be the input domain of a program P. Let C denote a set of test predicates.
If d ∈D satisfies test predicate c ∈C, then c(d) is said to be true. Selecting data to satisfy a test predicate means selecting data to exercise the condition combination in the course of executing P.
- With the above idea in mind, COMPLETE(T, C), where T ⊆D, is defined as follows:
- COMPLETE(T, C) ≡(∀c ∈C)(∃t ∈T )c(t) ∧(∀t ∈T )(∃c ∈C)c(t)
The above theory means that, for every test predicate, we select a test such that the test predicate is satisfied. Also, for every test selected, there exists a test predicate which is satisfied by the selected test. The definitions of an ideal test and thoroughness of a test do not reveal any relationship between them. However, we can establish a relationship between the two in the following way.
- Let B be the set of faults (or bugs) in a program P revealed by an ideal test
T I . Let a test engineer identify a set of test predicates C 1 and design a set of test cases T 1, such that COMPLETE(T 1, C 1) is satisfied. Let B1 represent the set of faults revealed by T 1. There is no guarantee that T 1 reveals all the faults. Later, the test engineer identifies a larger set of test predicates C 2 such that C 2 ⊃C 1 and designs a new set of test cases T 2 such that T 2 ⊃T 1 and COMPLETE(T 2, C 2) is satisfied. Let B2 be the set of faults revealed by T 2. Assuming that the additional test cases selected reveal more faults, we have B2 ⊃B1. If the test engineer repeats this process, he may ultimately identify a set of test predicates C I and design a set of test cases T I such that COMPLETE(T I , C I ) is satisfied and T I reveals the entire set of faults B. In this case, T I is a thorough test satisfying COMPLETE(T I , C I )
and represents an ideal test set.

#### Program Errors
Any approach to testing is based on assumptions about the way program faults occur. Faults are due to two main reasons:
- Faults occur due to our inadequate understanding of all conditions with which a program must deal.
- Faults occur due to our failure to realize that certain combinations of con- ditions require special treatments.
Goodenough and Gerhart classify program faults as follows:
- Logic Fault: This class of faults means a program produces incorrect results independent of resources required. That is, the program fails because of the faults present in the program and not because of a lack of resources.
- Logic faults can be further split into three categories:
- Requirements fault: This means our failure to capture the real require- ments of the customer.

<!-- p.67 -->
- 2.2 THEORY OF GOODENOUGH AND GERHART
- Design fault: This represents our failure to satisfy an understood requirement.
- Construction fault: This represents our failure to satisfy a design. Sup- pose that a design step says "Sort array A." To sort the array with N elements, one may choose one of several sorting algorithms. Let for (i = 0; i < N; i++) {
- :
- } be the desired for loop construct to sort the array. If a programmer writes the for loop in the form for (i = 0; i <= N; i++){
- :
- } then there is a construction error in the implementation.
- Performance Fault: This class of faults leads to a failure of the program to produce expected results within specified or desired resource limitations.
- A thorough test must be able to detect faults arising from any of the above reasons. Test data selection criteria must reflect information derived from each stage of software development. Since each type of fault is manifested as an improper effect produced by an implementation, it is useful to categorize the sources of faults in implementation terms as follows:
- Missing Control Flow Paths: Intuitively, a control flow path, or simply a path, is a feasible sequence of instructions in a program. A path may be missing from a program if we fail to identify a condition and specify a path to handle that condition. An example of a missing path is our failure to test for a zero divisor before executing a division. If we fail to recognize that a divisor can take a zero value, then we will not include a piece of code to handle the special case. Thus, a certain desirable computation will be missing from the program.
- Inappropriate Path Selection: A program executes an inappropriate path if a condition is expressed incorrectly. In Figure 2.2, we show a desired behavior and an implemented behavior. Both the behaviors are identical except in the condition part of the if statement. The if part of the imple- mented behavior contains an additional condition B. It is easy to see that
Desired behavior
- Implemented behavior if
- (A) proc1();
if
- (A && B) proc1();
else
- proc2(); else proc2();
Figure 2.2
- Example of inappropriate path selection.

<!-- p.68 -->
- THEORY OF PROGRAM TESTING both the desired part and the implemented part behave in the same way for all combinations of values of A and B except when A = 1 and B = 0.
- Inappropriate or Missing Action: There are three instances of this class of fault:
- One may calculate a value using a method that does not necessarily give the correct result. For example, a desired expression is x = x × w, whereas it is wrongly written as x = x + w. These two expressions produce identical results for several combinations of x and w, such as x = 1.5 and w = 3, for example.
- Failing to assign a value to a variable is an example of a missing action.
- Calling a function with the wrong argument list is a kind of inappropriate action.
The main danger due to an inappropriate or missing action is that the action is incorrect only under certain combinations of conditions. Therefore, one must do the following to find test data that reliably reveal errors:
- Identify all the conditions relevant to the correct operation of a program.
- Select test data to exercise all possible combinations of these conditions.
The above idea of selecting test data leads us to define the following terms:
- Test Data: Test data are actual values from the input domain of a program that collectively satisfy some test selection criteria.
- Test Predicate: A test predicate is a description of conditions and combina- tions of conditions relevant to correct operation of the program:
- Test predicates describe the aspects of a program that are to be tested.
- Test data cause these aspects to be tested.
- Test predicates are the motivating force for test data selection.
- Components of test predicates arise first and primarily from the speci- fications for a program.
- Further conditions and predicates may be added as implementations are considered.

#### Conditions for Reliability
A set of test predicates must at least satisfy the following conditions to have any chance of being reliable. These conditions are key to meaningful testing:
- Every individual branching condition in a program must be represented by an equivalent condition in C.
- Every potential termination condition in the program, for example, an over- flow, must be represented by a condition in C.
- Every condition relevant to the correct operation of the program that is implied by the specification and knowledge of the data structure of the program must be represented as a condition in C.

<!-- p.69 -->
- 2.3 THEORY OF WEYUKER AND OSTRAND

#### Drawbacks of Theory
Several difficulties prevent us from applying Goodenough and Gerhart's theory of an ideal test as follows [18]:
- The concepts of reliability and validity have been defined with respect to the entire input domain of a program. A criterion is guaranteed to be both reliable and valid if and only if it selects the entire domain as a single test.
- Since such exhaustive testing is impractical, one will have much difficulty in assessing the reliability and validity of a criterion.
- The concepts of reliability and validity have been defined with respect to a program. A test selection criterion that is reliable and valid for one program may not be so for another program. The goodness of a test set should be independent of individual programs and the faults therein.
- Neither validity nor reliability is preserved throughout the debugging pro- cess. In practice, as program failures are observed, the program is debugged to locate the faults, and the faults are generally fixed as soon as they are found. During this debugging phase, as the program changes, so does the idealness of a test set. This is because a fault that was revealed before debugging is no more revealed after debugging and fault fixing. Thus, properties of test selection criteria are not even "monotonic" in the sense of being either always gained or preserved or always lost or preserved.

#### THEORY OF WEYUKER AND OSTRAND
A key problem in the theory of Goodenough and Gerhart is that the reliability and validity of a criterion depend upon the presence of faults in a program and their types. Weyuker and Ostrand [18] provide a modified theory in which the validity and reliability of test selection criteria are dependent only on the program specification, rather than a program. They propose the concept of a uniformly ideal test selection criterion for a given output specification. In the theory of Goodenough and Gerhart, implicit in the definitions of the predicates OK(d) and SUCCESSFUL(T) is a program P. By abbreviating SUCCESSFUL() as SUCC(), the two predicates are rewritten as follows:
- OK(P, d): Define a predicate OK(P, d) which expresses the acceptability of result P(d). Thus, OK(P, d) = true if and only if P(d) is an acceptable outcome of program P.
- SUCC(P, T): For a given T ⊆D, T is a successful test for a program
- P, denoted by SUCC(P, T), if and only if, ∀t ∈T, OK(P, t). Thus,
- SUCC(T) = true if and only if, ∀t ∈T, OK(P, t).
With the above definitions of OK(P, d) and SUCC(P, T), the concepts of uniformly valid criterion, uniformly reliable criterion, and uniformly ideal test selection are defined as follows.

<!-- p.70 -->
- THEORY OF PROGRAM TESTING
- Uniformly Valid Criterion C: Criterion C is uniformly valid iff
- (∀P )[(∃d ∈D)(¬OK(P, d)) ⇒(∃T ⊆D)(C(T ) & ¬SUCC(P, T ))]
- Uniformly Reliable Criterion C: Criterion C is uniformly reliable iff
- (∀P )(∀T1, ∀T2 ⊆D)[(C(T1) & C(T2)) ⇒(SUCC(P, T1)
- ⇔SUCC(P, T2))]
- Uniformly Ideal Test Selection: A uniformly ideal test selection criterion for a given specification is both uniformly valid and uniformly reliable.
The external quantifier (∀P) binding the free variable P in the definition of uniformly valid criterion C essentially means that the rest of the predicate holds for all programs P for a given output specification. Similarly, the external quantifier (∀P) binding the free variable P in the definition of uniformly reliable criterion C means that the rest of the predicate holds for all programs P for a given output specification.
- Since a uniformly ideal test selection criterion is defined over all programs for a given specification, it was intended to solve all the program-dependent difficulties in the definitions given by Goodenough and Gerhart. However, the concept of uniformly ideal test selection also has several flaws. For example, for any significant program there can be no uniformly ideal criterion that is not trivial in the sense of selecting the entire input domain D. A criterion C is said to be trivially valid if the union of all tests selected by C is D. Hence, the following theorems.
Theorem.
- A criterion C is uniformly valid if and only if C is trivially valid.
Proof.
- Obviously a trivially valid criterion is valid. Now we need to show that a criterion C which is not trivially valid cannot be uniformly valid for a given output specification. For any element d not included in any test of C, one can write a program which is incorrect for d and correct for D −{d}.
Theorem.
- A criterion C is uniformly reliable if and only if C selects a single test set.
Proof.
- If C selects only one test, it is obviously reliable for any program. Now, assume that C selects different tests T 1 and T 2 and that t ∈T 1 but t /∈T 2. A program P exists which is correct with respect to test inputs in T 2 but incorrect on t. Thus, the two tests yield different results for P, and C is not reliable.
Now, we can combine the above two theorems to have the following corollary.
Corollary.
- A criterion C is uniformly valid and uniformly reliable if and only if
C selects only the single test set T = D.

<!-- p.71 -->
- 2.4 THEORY OF GOURLAY
- An important implication of the above corollary is that uniform validity and uniform reliability lead to exhaustive testing —and exhaustive testing is considered to be impractical. Next, the above corollary is reformulated to state that irrespective of test selection criterion used and irrespective of tests selected, except the entire
D, one can always write a program which can defeat the tests. A program P is said to defeat a test T if P passes T but fails on some other valid input. This is paraphrasing the well-known statement of Dijkstra that testing can only reveal the presence of errors, never their absence [16].
- Reliability and validity of test selection criterion are ideal goals, and ideal goals are rarely achieved. It is useful to seek less ideal but usable goals. By settling for less ideal goals, we essentially accept the reality that correctness of large programs is not something that we strive to achieve.
- Weyuker and Ostrand [18] have introduced the concept of a revealing criterion with respect to a subdomain, where a subdomain S is a subset of the input domain D. A test selection criterion C is revealing for a subdomain S if whenever S contains an input which is processed incorrectly then every test set which satisfies C is unsuccessful. In other words, if any test selected by C is successfully executed, then every test in S produces correct output. A predicate called
REVEALING(C, S) captures the above idea in the following definition:
REVEALING(C, S) iff (∃d ∈S)(¬OK(d)) ⇒(∀T ⊆S)(C(T ) ⇒¬SUCC(T ))
The key advantage in a revealing criterion is that it concerns only a subset of the input domain, rather than the entire input domain. By considering a subset of the input domain, programmers can concentrate on local errors. An important task in applying the idea of a revealing criterion is to partition the input domain into smaller subdomains, which is akin to partitioning a problem into a set of subproblems.
However, partitioning a problem into subproblems has been recognized to be a difficult task.

#### THEORY OF GOURLAY
An ideal goal in software development is to find out whether or not a program is correct, where a correct program is void of faults. Much research results have been reported in the field of program correctness. However, due to the highly constrained nature of program verification techniques, no developer makes any effort to prove the correctness of even small programs of, say, a few thousand lines, let alone large programs with millions of lines of code. Instead, testing is accepted in the industry as a practical way of finding faults in programs. The flip side of testing is that it cannot be used to settle the question of program correctness, which is the ideal goal. Even though testing cannot settle the program correctness issue, there is a need for a testing theory to enable us to compare the power of different test methods.
- To motivate a theoretical discussion of testing, we begin with an ideal process for software development, which consists of the following steps:

<!-- p.72 -->
- THEORY OF PROGRAM TESTING
- A customer and a development team specify the needs.
- The development team takes the specification and attempts to write a pro- gram to meet the specification.
- A test engineer takes both the specification and the program and selects a set of test cases. The test cases are based on the specification and the program.
- The program is executed with the selected test data, and the test outcome is compared with the expected outcome.
- The program is said to have faults if some tests fail.
- One can say the program to be ready for use if it passes all the test cases.
- We focus on the selection of test cases and the interpretation of their results.
We assume that the specification is correct, and the specification is the sole arbiter of the correctness of the program. The program is said to be correct if and only if it satisfies the specification. Gourlay's testing theory [19] establishes a relationship between three sets of entities, namely, specifications, programs, and tests, and provides a basis for comparing different methods for selecting tests.

#### Few Definitions
The set of all programs are denoted by P , the set of all specifications by S, and the set of all tests by T . Members of P will be denoted by p and q, members of
S will be denoted by r and s, and members of T will be denoted by t and u.
- Uppercase letters will denote subsets of P , S, and T . For examples, p ∈P ⊆P and t ∈T ⊆T , where t denotes a single test case. The correctness of a program p with respect to a specification s will be denoted by p corr s. Given s, p, and t, the predicate p ok(t) s means that the result of testing p under t is judged successful by specification s. The reader may recall that T denotes a set of test cases, and p ok(T) s is true if and only if p ok(t) s ∀t ∈T.
- We must realize that if a program is correct, then it will never produce any unexpected outcome with respect to the specification. Thus, p corr s ⇒p ok(t) s
∀t.
- A testing system is a collection < P, S, T , corr, ok >, where P ,
Definition.
S,
- T corr ⊆P × S,
- ⊆T × P × S, and are arbitrary sets, sets, ok and
∀p∀s∀t(p corr s ⇒p ok(t)s).
- Given a testing system < P, S, T , corr, ok > a new system < P, S,
Definition.
T ′, corr, ok′ > is called a set construction, where T ′ is the set of all subsets of T , and where p ok′(T )s ⇔∀t(t ∈T ⇒p ok(t)s). (The reader may recall that T is a member of T ′ because T ⊆T .)
- < P, S, T ′, corr, ok′ >, a set construction on a testing system < P, S,
Theorem.
T , corr, ok >, is itself a testing system.

<!-- p.73 -->
- 2.4 THEORY OF GOURLAY
- We need to show that p corr s ⇒p ok′(T ) s. Assume that p corr s holds.
Proof.
By assumption, the original system is a testing system. Thus, ∀t, p ok(t) s. If we choose a test set T, we know that, ∀t ∈T, p ok(t) s. Therefore, p ok′(T) s holds.
The set construction is interpreted as follows. A test consists of a number of trials of some sort, and success of the test as a whole depends on success of all the trials. In fact, this is the rule in testing practice, where a test engineer must run a program again and again on a variety of test data. Failure of any one run is enough to invalidate the program.
- Given a testing system < P , S, T , corr, ok > a new system < P ,
Definition.
S, T ′, corr, ok′ > is called a choice construction, where T ′ is the set of subsets of
T , and where p ok′(T) s ⇔∃t(t ∈T∧p ok(t) s). (The reader may recall that T is a member of T ′ because T ⊆T .)
- < P , S, T ′, corr, ok′ > , a choice construction on a testing system
Theorem.
< P , S, T , corr, ok > , is itself a testing system.
- Similar to the previous theorem, we need to show that p corr s ⇒p ok′(T)
Proof.
s. Assume that p corr s. Thus, ∀t, p ok(t) s. If we pick a nonempty test set T, we know that ∃t ∈T such that p ok(t) s. Thus, we can write ∀T(T̸ = φ ⇒∃t(t ∈T∧p ok(t) s)), and ∀T(T̸ = φ ⇒p ok′(T) s). The empty test set φ must be excluded from (T ') because a testing system must include at least one test.
The choice construction models the situation in which a test engineer is given a number of alternative ways of testing the program, all of which are assumed to be equivalent.
- A test method is a function M :P × S →T .
Definition.
That is, in the general case, a test method takes the specification S and an implementation program P and produces test cases. In practice, test methods are predominantly program dependent, specification dependent, or totally dependent on the expectations of customers, as explained below:
- Program Dependent: In this case, T = M (P), that is, test cases are derived solely based on the source code of a system. This is called white-box testing. Here, a test method has complete knowledge of the internal details of a program. However, from the viewpoint of practical testing, a white-box method is not generally applied to an entire program.
- One applies such a method to small units of a given large system. A unit refers to a function, procedure, method, and so on. A white-box method allows a test engineer to use the details of a program unit. Effective use of a program unit requires a thorough understanding of the unit. Therefore, white-box test methods are used by programmers to test their own code.

<!-- p.74 -->
- THEORY OF PROGRAM TESTING
- Specification Dependent: In this case, T = M (S), that is, test cases are derived solely based on the specification of a system. This is called black-box testing. Here, a test method does not have access to the internal details of a program. Such a method uses information provided in the specification of a system. It is not unusual to use an entire specification in the generation of test cases because specifications are much smaller in size than their corresponding implementations. Black-box methods are generally used by the development team and an independent system test group.
- Expectation Dependent: In practice, customers may generate test cases based on their expectations from the product at the time of taking delivery of the system. These test cases may include continuous-operation tests, usability tests, and so on.

#### Power of Test Methods
A tester is concerned with the methods to produce test cases and to compare test methods so that they can identify an appropriate test method. Let M and N be two test methods. For M to be at least as good as N , we must have the situation that whenever N finds an error, so does M . In other words, whenever a program fails under a test case produced by method N , it will also fail under a test case produced by method M , with respect to the same specification. Therefore, F N ⊆F M , where
F N and F M are the sets of faults discovered by test sets produced by methods N and M , respectively.
- Let T M and T N be the set of test cases produced by methods M and N , respectively. Then, we need to follow two ways to compare their fault detection power.
- Case 1: T M ⊇T N . In this case, it is clear that method M is at least as good as method N . This is because method M produces test cases which reveal all the faults revealed by test cases produced by method N . This case is depicted in Figure 2.3a.
- Case 2: T M and T N overlap, but T M ⊉T N . This case suggests that T M does not totally contain T N . To be able to compare their fault detection ability, we execute the program P under both sets of test cases, namely
- T M and T N . Let F M and F N be the sets of faults detected by test sets
- T M and T N , respectively. If F M ⊇F N , then we say that method M is at least as good as method N . This situation is explained in Figure 2.3b.

#### ADEQUACY OF TESTING
Testing gives designers and programmers much confidence in a software component or a complete product if it passes their test cases. Assume that a set of test cases

<!-- p.75 -->
- 2.5 ADEQUACY OF TESTING
- S
- N
- TM
- TN
- M
- P
- (a)
- TN
S
- N
- Execute
- FN
- P
- FM
- TM
- M
P
- (b)
- Different ways of comparing power of test methods: (a) produces all test
Figure 2.3 cases produced by another method; (b) test sets have common elements.
T has been designed to test a program P. We execute P with the test set T. If T reveals faults in P, then we modify the program in an attempt to fix those faults.
At this stage, there may be a need to design some new test cases, because, for example, we may include a new procedure in the code. After modifying the code, we execute the program with the new test set. Thus, we execute the test-and-fix loop until no more faults are revealed by the updated test set. Now we face a dilemma as follows: Is P really fault free, or is T not good enough to reveal the remaining faults in P? From testing we cannot conclude that P is fault free, since, as Dijkstra observed, testing can reveal the presence of faults, but not their absence. Therefore, if P passes T, we need to know that T is "good enough" or, in other words, that T is an adequate set of tests. It is important to evaluate the adequacy of T because if T is found to be not adequate, then more test cases need to be designed, as illustrated in Figure 2.4. Adequacy of T means whether or not
T thoroughly tests P.
- Ideally, testing should be performed with an adequate test set T. Intuitively, the idea behind specifying a criterion for evaluating test adequacy is to know whether or not sufficient testing has been done. We will soon return to the idea of test adequacy. In the absence of test adequacy, developers will be forced to use ad hoc measures to decide when to stop testing. Some examples of ad hoc measures for stopping testing are as follows [13]:
- Stop when the allocated time for testing expires.
- Stop when it is time to release the product.
- Stop when all the test cases execute without revealing faults.
Figure 2.4 depicts two important notions concerning test design and evaluating test adequacy as follows:

<!-- p.76 -->
- THEORY OF PROGRAM TESTING
Design a set of test cases T to test a program P.
- Execute P with T.
- Yes
- Does T reveal
- Fix the faults in P. If there faults in P?
is a need, augment T with new test cases.
- No
- No
- Is T an
- Augment T with new test cases. adequate test set?
- Yes
- Stop
Figure 2.4
- Context of applying test adequacy.
- Adequacy of a test set T is evaluated after it is found that T reveals no more faults. One may argue: Why not design test cases to meet an adequacy criterion? However, it is important to design test cases independent of an adequacy criterion because the primary goal of testing is to locate errors, and, thus, test design should not be constrained by an adequacy criterion.
- An example of a test design criteria is as follows: Select test cases to execute all statements in a program at least once. However, the difficulty with such a test design criterion is that we may not be able to know whether every program statement can be executed. Thus, it is difficult to judge the adequacy of the test set selected thereby. Finally, since the goal of testing is to reveal faults, there is no point in evaluating the adequacy of the test set as long as faults are being revealed.
- An adequate test set T does not say anything about the correctness of a program. A common understanding of correctness is that we have found and fixed all faults in a program to make it "correct." However, in practice, it is not realistic—though very much desirable—to find and fix all faults in a program. Thus, on the one hand, an adequacy criterion may not try

<!-- p.77 -->
- 2.6 LIMITATIONS OF TESTING to aim for program correctness. On the other hand, a fault-free program should not turn any arbitrary test set T into an adequate test.
The above two points tell us an important notion: that the adequacy of a test set be evaluated independent of test design processes for the programs under test. Intuitively, a test set T is said to be adequate if it covers all aspects of the actual computation performed by a program and all computations intended by its specification. Two practical methods for evaluating test adequacy are as follows:
- Fault Seeding: This method refers to implanting a certain number of faults in a program P and executing P with test set T. If T reveals k percent of the implanted faults, we assume that T has revealed only k percent of the original faults. If 100% of the implanted faults have been revealed by T, we feel more confident about the adequacy of T. A thorough discussion of fault seeding can be found in Chapter 13.
- Program Mutation: Given a program P, a mutation is a program obtained by making a small change to P. In the program mutation method, a series of mutations are obtained from P. Some of the mutations may contain faults and the rest are equivalent to P. A test set T is said to be adequate if it causes every faulty mutation to produce an unexpected outcome. A more thorough discussion of program mutation can be found in Chapter 3.

#### LIMITATIONS OF TESTING
Ideally, all programs should be correct, that is, there is no fault in a program. Due to the impractical nature of proving even small programs to be correct, customers and software developers rely on the efficacy of testing. In this section, we introduce two main limitations of testing:
- Testing means executing a program with a generally small, proper subset of the input domain of the program. A small, proper subset of the input domain is chosen because cost may not allow a much larger subset to be chosen, let alone the full input set. Testing with the full input set is known as exhaustive testing. Thus, the inherent need to test a program with a small subset of the input domain poses a fundamental limit on the efficacy of testing. The limit is in the form of our inability to extrapolate the correctness of results for a proper subset of the input domain to program correctness. In other words, even if a program passes a test set T, we cannot conclude that the program is correct.
- Once we have selected a subset of the input domain, we are faced with the problem of verifying the correctness of the program outputs for individual test input. That is, a program output is examined to determine if the program performed correctly on the test input. The mechanism which verifies the correctness of a program output is known as an oracle. The concept of an oracle is discussed in detail in Chapter 9. Determining the correctness

<!-- p.78 -->
- THEORY OF PROGRAM TESTING of a program output is not a trivial task. If either of the following two conditions hold, a program is considered nontestable [20]:
- There does not exist an oracle.
- It is too difficult to determine the correct output.
- If there is no mechanism to verify the correctness of a program output or it takes an extraordinary amount of time to verify an output, there is not much to be gained by running the test.

#### SUMMARY
The ideal, abstract goal of testing is to reveal all faults in a software system without exhaustively testing the software. This idea is the basis of the concept of an ideal test developed by Goodenough and Gerhart [17]. An ideal test is supposed to be a small, proper subset of the entire input domain, and we should be able to extrapolate the results of an ideal test to program correctness. In other words, in an abstract sense, if a program passes all the tests in a carefully chosen test set, called an ideal test, we are in a position to claim that the program is correct.
- Coupled with the concept of an ideal test is a test selection criterion which allows us to pick members of an ideal test. A test selection criterion is characterized in terms of reliability and validity. A reliable criterion is one which selects test cases such that a program either passes all tests or fails all tests. On the other hand, a valid criterion is one which selects at least one test set which fails in case the program contains a fault. If a criterion is both valid and reliable, then any test selected by the criterion is an ideal test. The theory has a few drawback. First, the concepts of reliability and validity have been defined with respect to one program and its entire input domain. Second, neither reliability nor validity is preserved throughout the debugging phase of software development.
- Faults occur due to our inadequate understanding of all conditions that a program must deal with and our failure to realize that certain combinations of conditions require special treatments. Goodenough and Gerhart categorize faults into five categories: logic faults, requirement faults, design faults, construction faults, and performance faults.
- Weyuker and Ostrand [18] tried to eliminate the drawbacks of the theory of
Goodenough and Gerhart by proposing the concept of a uniformly ideal test. The concept is defined with respect to all programs designed to satisfy a specification, rather than just one program—hence the concept of "uniformity" over all program instances for a given specification. Further, the idea of uniformity was extended to test selection criteria in the form of a uniformly reliable and uniformly valid criterion. However, their theory too is impractical because a uniformly valid and uniformly reliable criterion selects the entire input domain of a program, thereby causing exhaustive testing. Next, the idea of an ideal test was extended to a proper subset of the input domain called a subdomain, and the concept of a revealing criterion was defined.

<!-- p.79 -->
- LITERATURE REVIEW
- Though testing cannot settle the question of program correctness, different testing methods continue to be developed. For example, there are specificationbased testing methods and code-based testing methods. It is important to develop a theory to compare the power of different testing methods. Gourlay [19] put forward a theory to compare the power of testing methods based on their fault detection abilities.
- A software system undergoes multiple test–fix–retest cycles until, ideally, no more faults are revealed. Faults are fixed by modifying the code or adding new code to the system. At this stage there may be a need to design new test cases.
When no more faults are revealed, we can conclude this way: either there is no fault in the program or the tests could not reveal the faults. Since we have no way to know the exact situation, it is useful to evaluate the adequacy of the test set.
There is no need to evaluate the adequacy of tests so long as they reveal faults. Two practical ways of evaluating test adequacy are fault seeding and program mutation.
- Finally, we discussed two limitations of testing. The first limitation of testing is that it cannot settle the question of program correctness. In other words, by testing a program with a proper subset of the input domain and observing no fault, we cannot conclude that there are no remaining faults in the program. The second limitation of testing is that in several instances we do not know the expected output of a program. If for some inputs the expected output of a program is not known or it cannot be determined within a reasonable amount of time, then the program is called nontestable [20].

#### LITERATURE REVIEW
Weyuker and Ostrand [18] have shown by examples how to construct revealing subdomains from source code. Their main example is the well-known triangle classification problem. The triangle classification problem is as follows. Let us consider three positive integers A, B, and C. The problem is to find whether the given integers represent the sides of an equilateral triangle, the sides of a scalene right triangle, and so on.
- Weyuker [13] has introduced the notion of program inference to capture the notion of test data adequacy. Essentially, program inference refers to deriving a program from its specification and a sample of its input–output behavior. On the other hand, the testing process begins with a specification S and a program P and selects input–output pairs that characterize every aspect of the actual computations performed by the program and the intended computations performed by the specification. Thus, program testing and program inference are thought of as inverse processes. A test set T is said to be adequate if T contains sufficient data to infer the computations defined by both S and P. However, Weyuker [13] explains that such an adequacy criterion is not pragmatically usable. Rather, the criterion can at best be used as a guide. By considering the difficulty in using the criterion,
Weyuker defines two weaker adequacy criterion, namely program adequate and specification adequate. A test set T is said to be program adequate if it contains sufficient data to infer the computations defined by P. Similarly, the test set T is

<!-- p.80 -->
- THEORY OF PROGRAM TESTING said to be specification adequate if it contains sufficient data to infer the computations defined by S. It is suggested that depending upon how test data are selected, one of the two criteria can be eased out. For example, if T is derived from S, then it is useful to evaluate if T is program adequate. Since T is selected from S, T is expected to contain sufficient data to infer the computations defined by S, and there is no need to evaluate T's specification adequacy. Similarly, if T is derived from P, it is useful to evaluate if T is specification adequate.
- The students are encouraged to read the article by Stuart H. Zweben and John
S. Gourlay entitled "On the Adequacy of Weyuker's Test Data Adequacy Axioms"
[15] The authors raise the issue of what makes an axiomatic system as well as what constitutes a proper axiom. Weyuker responds to the criticism at the end of the article. Those students have never seen such a professional interchange; this is worth reading for this aspect alone. This article must be read along with the article by Elaine Weyuker entitled "Axiomatizing Software Test Data Adequacy" [12].
- Martin David and Elaine Weyuker [9] present an interesting notion of distance between programs to study the concept of test data adequacy. Specifically, they equate adequacy with the capability of a test set to be able to successfully distinguish a program being tested from all programs that are sufficiently close to it and differ in input–output behavior from the given program.
- Weyuker [12, 21] proposed a set of properties to evaluate test data adequacy criteria. Some examples of adequacy criteria are to (i) ensure coverage of all branches in the program being tested and (ii) ensure that boundary values of all input data have been selected for the program under test. Parrish and Zweben
[11] formalized those properties and identified dependencies within the set. They formalized the adequacy properties with respect to criteria that do not make use of the specification of the program under test.
- Frankl and Weyuker [10] compared the relative fault-detecting ability of a number of structural testing techniques, namely, data flow testing, mutation testing, and a condition coverage technique, to branch testing. They showed that the former three techniques are better than branch testing according to two probabilistic measures.
- A good survey on test adequacy is presented in an article by Hong Zhu,
Patrick A. V. Hall, and John H. R. May entitled "Software Unit Test Coverage and Adequacy" [14]. In this article, various types of software test adequacy criteria proposed in the literature are surveyed followed by a summary of methods for comparison and assessment of adequacy criteria.

#### REFERENCES
1. R. Gupta, M. J. Harrold, and M. L. Soffa. An Approach to Regression Testing Using Slicing.
- Paper presented at the IEEE-CS International Conference on Software Maintenance, Orlando, FL,
- November 1992, pp. 299–308.
2. G. Rothermel and M. Harrold. Analyzing Regression Test Selection Techniques. IEEE Transactions
- on Software Engineering, August 1996, pp. 529–551.

<!-- p.81 -->
- REFERENCES
3. V. R. Basili and R. W. Selby. Comparing the Effectiveness of Software Testing. IEEE Transactions
- on Software Engineering, December 1987, pp. 1278–1296.
4. W. E. Howden. Weak Mutation Testing and Completeness of Test Sets. IEEE Transactions on
- Software Engineering, July 1982, pp. 371–379.
5. D. S. Rosenblum and E. J. Weyuker. Using Coverage Information to Predict the Cost-effectiveness
- of Regression Testing Strategies. IEEE Transactions on Software Engineering, March 1997, pp.
6. L. Baresi and M. Young. Test Oracles, Technical Report CIS-TR-01–02. University of Oregon,
- Department of Computer and Information Science, Eugene, OR, August 2002, pp. 1–55.
7. Q. Xie and A. M. Memon. Designing and Comparing Automated Test Oracles for Gui Based
- Software Applications. ACM Transactions on Software Engineering amd Methodology, February
- 2007, pp. 1–36.
8. G. Rothermel, R. Untch, C. Chu, and M. Harrold. Prioritizing Test Cases for Regression Testing.
- IEEE Transactions on Software Engineering, October 2001, pp. 929–948.
9. M. Davis and E. J. Weyuker. Metric Space-Based Test-Data Adequacy Criteria. Computer Journal,
- January 1988, pp. 17–24.
10. P. G. Frankl and E. J. Weyuker. Provable Improvements on Branch Testing. IEEE Transactions on
- Software Engineering, October 1993, pp. 962–975.
11. A. Parrish and S. H. Zweben. Analysis and Refinement of Software Test Data Adequacy Properties.
- IEEE Transactions on Software Engineering, June 1991, pp. 565–581.
12. E. J. Weyuker. Axiomatizing Software Test Data Adequacy. IEEE Transactions on Software Engi-
- neering, December 1986, pp. 1128–1138.
13. E. J. Weyuker. Assessing Test Data Adequacy through Program Inference. ACM Transactions on
- Programming Languages and Systems, October 1983, pp. 641–655.
14. H. Zhu, P. A. V. Hall, and J. H. R. May. Software Unit Test Coverage and Adequacy. ACM
- Computing Surveys, December 1997, pp. 366–427.
15. S. H. Zweben and J. S. Gourlay. On the Adequacy of Weyuker's Test Data Adequacy Axioms.
- IEEE Transactions on Software Engineering, April 1989, pp. 496–500.
16. E. W. Dijkstra. Notes on Structured Programming. In Structured Programming, O.-J. Dahl, E. W.
- Dijkstra, and C. A. R. Hoare, Eds. Academic, New York, 1972, pp. 1–81.
17. J. B. Goodenough and S. L. Gerhart. Toward a Theory of Test Data Selection. IEEE Transactions
- on Software Engineering, June 1975, pp. 26–37.
18. E. J. Weyuker and T. J. Ostrand. Theories of Program Testing and the Application of Revealing
- Subdomains. IEEE Transactions on Software Engineering, May 1980, pp. 236–246.
19. J. S. Gourlay. A Mathematical Framework for the Investigation of Testing. IEEE Transactions on
- Software Engineering, November 1983, pp. 686–709.
20. E. J. Weyuker. On Testing Non-Testable Programs. Computer Journal, Vol. 25, No. 4, 1982, pp.
21. E. J. Weyuker. The Evaluation of Program-Based Software Test Data Adequacy Criteria. Commu-
- nications of the ACM , June 1988, pp. 668–675.

**Exercises**
1. Explain the concept of an ideal test.
2. Explain the concept of a selection criterion in test design.
3. Explain the concepts of a valid and reliable criterion.
4. Explain five kinds of program faults.
5. What are the drawbacks of Goodenough and Gerhart's theory of program
- testing?

<!-- p.82 -->
- THEORY OF PROGRAM TESTING
6. Explain the concepts of a uniformly ideal test as well as the concepts of
- uniformly valid and uniformly reliable criteria.
7. Explain how two test methods can be compared.
8. Explain the need for evaluating test adequacy.
9. Explain two practical methods for assessing test data adequacy.
10. Explain the concept of a nontestable program.
