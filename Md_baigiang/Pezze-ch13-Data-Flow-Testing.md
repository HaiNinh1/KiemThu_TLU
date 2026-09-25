# Pezzè & Young — Software Testing and Analysis: Process, Principles and Techniques — Chương 13: Data Flow Testing

> Nguồn: `Software Testing and Analysis - Process, Principles and Techniques.pdf` — trang 257–266 (PDF 564 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.257 -->

### Chapter 13

## Data Flow Testing
Exercising every statement or branch with test cases is a practical goal, but exercising every path is impossible. Even the number of simple (that is, loop-free) paths can be exponential in the size of the program. Path-oriented selection and adequacy criteria must therefore select a tiny fraction of control flow paths. Some control flow adequacy criteria, notably the loop boundary interior condition, do so heuristically. Data flow test adequacy criteria improve over pure control flow criteria by selecting paths based on how one syntactic element can affect the computation of another.

#### Required Background
- Chapter 6
At least the basic data flow models presented in Chapter 6, Section 6.1, are required to understand this chapter, although algorithmic details of data flow analysis can be deferred. Section 6.5 of that chapter is important background for
Section 13.4 of the current chapter. The remainder of Chapter 6 is useful background but not strictly necessary to understand and apply data flow testing.
- Chapter 9
The introduction to test case adequacy and test case selection in general sets the context for this chapter. It is not strictly required for understanding this chapter, but is helpful for understanding how the techniques described in this chapter should be applied.
- Chapter 12
The data flow adequacy criteria presented in this chapter complement control flow adequacy criteria. Knowledge about control flow adequacy criteria is desirable but not strictly required for understanding this chapter.

<!-- p.258 -->
Data Flow Testing

#### Overview
We have seen in Chapter 12 that structural testing criteria are practical for single elements of the program, from simple statements to complex combinations of conditions, but become impractical when extended to paths. Even the simplest path testing criteria require covering large numbers of paths that tend to quickly grow far beyond test suites of acceptable size for nontrivial programs.
- Close examination of paths that need to be traversed to satisfy a path selection criterion often reveals that, among a large set of paths, only a few are likely to uncover faults that could have escaped discovery using condition testing coverage. Criteria that select paths based on control structure alone (e.g., boundary interior testing) may not be effective in identifying these few significant paths because their significance depends not only on control flow but on data interactions.
- Data flow testing is based on the observation that computing the wrong value leads to a failure only when that value is subsequently used. Focus is therefore moved from control flow to data flow. Data flow testing criteria pair variable definitions with uses, ensuring that each computed value is actually used, and thus selecting from among many execution paths a set that is more likely to propagate the result of erroneous computation to the point of an observable failure.
- Consider, for example, the C function cgi decode of Figure 13.1, which decodes a string that has been transmitted through the Web's Common Gateway Interface. Data flow testing criteria would require one to execute paths that first define (change the value of) variable eptr (e.g., by incrementing it at line 37) and then use the new value of variable eptr (e.g., using variable eptr to update the array indexed by dptr at line 34).
Since a value defined in one iteration of the loop is used on a subsequent iteration, we are obliged to execute more than one iteration of the loop to observe the propagation of information from one iteration to the next.

#### Definition-Use Associations
Data flow testing criteria are based on data flow information — variable definitions and uses. Table 13.1 shows definitions and uses for the program cgi decode of Figure 13.1.
Recall that when a variable occurs on both sides of an assignment, it is first used and then defined, since the value of the variable before the assignment is used for computing the value of the variable after the assignment. For example, the ++eptr increment operation in C is equivalent to the assignment eptr = eptr + 1, and thus first uses and then defines variable eptr.
- We will initially consider treatment of arrays and pointers in the current example in a somewhat ad hoc fashion and defer discussion of the general problem to Section 13.4.
- Variables eptr and dptr are used for indexing the input and output strings.
In program cgi decode, we consider the variables as both indexes (eptr and dptr) and strings (*eptr and *dptr). The assignment *dptr = *eptr is treated as a definition of the string *dptr as well as a use of the index dptr, the index eptr, and the string *eptr, since the result depends on both indexes as well as the contents of the source string. A change to an index is treated as a definition of both the index and the string, since a

<!-- p.259 -->
- Definition-Use Associations
- /* External file hex values.h defines Hex Values[128]
- * with value 0 to 15 for the legal hex digits (case-insensitive)
- * and value -1 for each illegal digit including special characters
- */
- #include "hex values.h"
- /**
- Translate a string from the CGI encoding to plain ascii text.
- *
- '+' becomes space, %xx becomes byte with hex value xx,
- * other alphanumeric characters map to themselves.
- *
- Returns 0 for success, positive for erroneous input
- *
- 1 = bad hexadecimal digit
- */ int cgi decode(char *encoded, char *decoded) { char *eptr = encoded;
char *dptr = decoded;
int ok=0;
while (*eptr) { char c;
c = *eptr;
if (c == '+') {
- /* Case 1: '+' maps to blank */
- *dptr = ' ';
- } else if (c == '%') { /* Case 2: '%xx' is hex for character xx */ int digit high = Hex Values[*(++eptr)];
int digit low
- = Hex Values[*(++eptr)]; digit high == -1 || digit low == -1 ) { if (
- /* *dptr='?'; */ ok=1; /* Bad return code */
- } else {
- *dptr = 16* digit high + digit low;
- }
- } else { /* Case 3: All other characters map to themselves */
- *dptr = *eptr;
- }
- ++dptr;
- ++eptr;
- }
- *dptr = '\0';
- /* Null terminator for string */ return ok;
- }
Figure 13.1: The C function cgi decode, which translates a cgi-encoded string to a plain ASCII string (reversing the encoding applied by the common gateway interface of most Web servers). This program is also used in Chapter 12 and also presented in
Figure 12.1 of Chapter 12.

<!-- p.260 -->
Data Flow Testing
Variable
- Definitions
- Uses encoded decoded
*eptr
- 15, 25, 26, 37
- 18, 20, 25, 26, 34 eptr
- 15, 25, 26, 37
- 15, 18, 20, 25, 26, 34, 37
*dptr
- 16, 23, 31, 34, 36, 39 dptr
- 16, 23, 31, 34, 36, 39 ok
- 17, 29 c
- 22, 24 digit high
- 27, 31 digit low
- 27, 31
Hex Values
- 25, 26
Table 13.1: Definitions and uses for C function cgi decode. *eptr and *dptr indicate the strings, while eptr and dptr indicate the indexes.
change of the index changes the value accessed by it. For example, in the statement at line 36 (++dptr), we have a use of variable dptr followed by a definition of variables dptr and *dptr.
- It is somewhat counterintuitive that we have definitions of the string *eptr, since it is easy to see that the program is scanning the encoded string without changing it. For the purposes of data flow testing, though, we are interested in interactions between computation at different points in the program. Incrementing the index eptr is a "definition" of *eptr in the sense that it can affect the value that is next observed by a use of *eptr.
- Pairing definitions and uses of the same variable v identifies potential data interactions through v — definition-use pairs (DU pairs). Table 13.2 shows the DU pairs
∆DU pair in program cgi decode of Figure 13.1. Some pairs of definitions and uses from Table 13.1 do not occur in Table 13.2, since there is no definition-clear path between the two statements. For example, the use of variable eptr at line 15 cannot be reached from the increment at line 37, so there is no DU pair ⟨37,15⟩. The definitions of variables *eptr and eptr at line 25, are paired only with the respective uses at line 26, since successive definitions of the two variables at line 26 kill the definition at line 25 and eliminate definition-clear paths to any other use.
- A DU pair requires the existence of at least one definition-clear path from definition to use, but there may be several. Additional uses on a path do not interfere with the pair. We sometimes use the term DU path to indicate a particular definition-clear path
∆DU path between a definition and a use. For example, let us consider the definition of *eptr at line 37 and the use at line 34. There are infinitely many paths that go from line 37 to the use at line 34. There is one DU path that does not traverse the loop while going from 37 to 34. There are infinitely many paths from 37 back to 37, but only two DU paths, because the definition at 37 kills the previous definition at the same point.
- Data flow testing, like other structural criteria, is based on information obtained through static analysis of the program. We discard definitions and uses that cannot be statically paired, but we may select pairs even if none of the statically identifiable

<!-- p.261 -->
- Data Flow Testing Criteria
Variable
- DU Pairs
- ⟨15, 18 ⟩, ⟨15, 20 ⟩, ⟨15, 25 ⟩, ⟨15, 34 ⟩⟨25, 26 ⟩, ⟨26, 37 ⟩
*eptr
- ⟨37, 18 ⟩, ⟨37, 20 ⟩, ⟨37, 25 ⟩, ⟨37, 34 ⟩
- ⟨15, 15 ⟩, ⟨15, 18 ⟩, ⟨15, 20 ⟩, ⟨15, 25 ⟩, ⟨15, 34 ⟩, ⟨15, 37 ⟩, eptr
- ⟨25, 26 ⟩, ⟨26, 37 ⟩⟨37, 18 ⟩, ⟨37, 20 ⟩, ⟨37, 25 ⟩, ⟨37, 34 ⟩, ⟨37, 37 ⟩
- ⟨39, 40 ⟩
*dptr
- ⟨16, 16 ⟩, ⟨16, 23 ⟩, ⟨16, 31 ⟩, ⟨16, 34 ⟩, ⟨16, 36 ⟩, ⟨16, 39 ⟩, dptr
- ⟨36, 23 ⟩, ⟨36, 31 ⟩, ⟨36, 34 ⟩, ⟨36, 36 ⟩, ⟨36, 39 ⟩
- ⟨17, 40 ⟩, ⟨29, 40 ⟩ ok
- ⟨20, 22 ⟩, ⟨20 24 ⟩ c
- ⟨25, 27 ⟩, ⟨25, 31 ⟩ digit high
- ⟨26, 27 ⟩, ⟨26, 31 ⟩ digit low
- ⟨14, 15⟩ encoded
- ⟨14, 16⟩ decoded
Table 13.2: DU pairs for C function cgi decode. Variable Hex Values does not appear because it is not defined (modified) within the procedure.
definition-clear paths is actually executable. In the current example, we have made use of information that would require a quite sophisticated static data flow analyzer, as discussed in Section 13.4.

#### Data Flow Testing Criteria
Various data flow testing criteria can be defined by requiring coverage of DU pairs in various ways.
The All DU pairs adequacy criterion requires each DU pair to be exercised in at least one program execution, following the idea that an erroneous value produced by one statement (the definition) might be revealed only by its use in another statement.
- ∆all DU pairs
A test suite T for a program P satisfies the all DU pairs adequacy criterion iff, for
- adequacy criterion each DU pair du of P, at least one test case in T exercises du.
The corresponding coverage measure is the proportion of covered DU pairs:
- ∆all DU pairs
The all DU pairs coverage CDU pairs of T for P is the fraction of DU pairs of program
- coverage
P exercised by at least one test case in T.
- CDU pairs = number of exercised DU pairs number of DU pairs
The all DU pairs adequacy criterion assures a finer grain coverage than statement and branch adequacy criteria. If we consider, for example, function cgi decode, we can easily see that statement and branch coverage can be obtained by traversing the while loop no more than once, for example, with the test suite Tbranch = {"+","%3D","%FG","t"} while several DU pairs cannot be covered without executing the while loop at least

<!-- p.262 -->
Data Flow Testing twice. The pairs that may remain uncovered after statement and branch coverage correspond to occurrences of different characters within the source string, and not only at the beginning of the string. For example, the DU pair ⟨37, 25⟩for variable *eptr can be covered with a test case TCDU pairs"test%3D" where the hexadecimal escape sequence occurs inside the input string, but not with "%3D." The test suite TDU pairs obtained by adding the test case TCDU pairs to the test suite Tbranch satisfies the all DU pairs adequacy criterion, since it adds both the cases of a hexadecimal escape sequence and an
ASCII character occurring inside the input string.
- One DU pair might belong to many different execution paths. The All DU paths adequacy criterion extends the all DU pairs criterion by requiring each simple (non looping) DU path to be traversed at least once, thus including the different ways of pairing definitions and uses. This can reveal a fault by exercising a path on which a definition of a variable should have appeared but was omitted.
∆all DU paths
- A test suite T for a program P satisfies the all DU paths adequacy criterion iff, for adequacy criterion each simple DU path dp of P, there exists at least one test case in T that exercises a path that includes dp.
The corresponding coverage measure is the fraction of covered simple DU paths:
∆all DU paths
- The all DU pair coverage CDU paths of T for P is the fraction of simple DU paths of coverage program P executed by at least one test case in T.
- CDU paths = number of exercised simple DU paths number of simple DU paths
- The test suite TDU pairs does not satisfy the all DU paths adequacy criterion, since both DU pairs ⟨37,37⟩for variable eptr and ⟨36,23⟩for variable dptr correspond each to two simple DU paths, and in both cases one of the two paths is not covered by test cases in TDU pairs. The uncovered paths correspond to a test case that includes character
'+' occurring within the input string (e.g., test case TCDU paths = "test+case").
- Although the number of simple DU paths is often quite reasonable, in the worst case it can be exponential in the size of the program unit. This can occur when the code between the definition and use of a particular variable is essentially irrelevant to that variable, but contains many control paths, as illustrated by the example in Figure 13.2:
The code between the definition of ch in line 2 and its use in line 12 does not modify ch, but the all DU paths coverage criterion would require that each of the 256 paths be exercised.
- We normally consider both All DU paths and All DU pairs adequacy criteria as relatively powerful and yet practical test adequacy criteria, as depicted in Figure 12.8 on page 231. However, in some cases, even the all DU pairs criterion may be too costly.
In these cases, we can refer to a coarser grain data flow criterion, the All definitions adequacy criterion, which requires pairing each definition with at least one use.
∆all definitions
- A test suite T for a program P satisfies the all definitions adequacy criterion for P adequacy criterion iff, for each definition def of P, there exists at least one test case in T that exercises a
DU pair that includes def.

<!-- p.263 -->
- Data Flow Coverage with Complex Structures void countBits(char ch) { int count = 0;
if (ch & 1) ++count;
if (ch & 2) ++count;
if (ch & 4) ++count;
if (ch & 8) ++count;
if (ch & 16) ++count;
if (ch & 32) ++count;
if (ch & 64) ++count;
if (ch & 128) ++count;
printf("'%c' (0X%02x) has %d bits set to 1\n", ch, ch, count);
- }
Figure 13.2: A C procedure with a large number of DU paths. The number of DU paths for variable ch is exponential in the number of if statements, because the use in each increment and in the final print statement can be paired with any of the preceding definitions. The number of DU paths for variable count is the same as the number of
DU pairs. For variable ch, there is only one DU pair, matching the procedure header with the final print statement, but there are 256 definition-clear paths between those statements — exponential in the number of intervening if statements.
The corresponding coverage measure is the proportion of covered definitions, where we say a definition is covered only if the value is used before being killed:
- ∆all definitions
The all definitions coverage CDe f of T for P is the fraction of definitions of program
- coverage
P covered by at least one test case in T.
- Cde fs = number of covered definitions number of definitions

#### Data Flow Coverage with Complex Structures
Like all static analysis techniques, data flow analysis approximates the effects of program executions. It suffers imprecision in modeling dynamic constructs, in particular dynamic access to storage, such as indexed access to array elements or pointer access to dynamically allocated storage. We have seen in Chapter 6 (page 94) that the proper treatment of potential aliases involving indexes and pointers depends on the use to which analysis results will be put. For the purpose of choosing test cases, some risk of underestimating alias sets may be preferable to gross overestimation or very expensive analysis.
The precision of data flow analysis depends on the precision of alias information used in the analysis. Alias analysis requires a trade-off between precision and compu-

<!-- p.264 -->
Data Flow Testing
- void pointer abuse() { int i=5, j=10, k=20;
int *p, *q;
p = &j + 1;
q = &k;
- *p = 30;
- *q = *q + 55; printf("p=%d, q=%d\n", *p, *q);
- }
Figure 13.3: Pointers to objects in the program stack can create essentially arbitrary definition-use associations, particularly when combined with pointer arithmetic as in this example.
tational expense, with significant overestimation of alias sets for approaches that can be practically applied to real programs. In the case of data flow testing, imprecision can be mitigated by specializing the alias analysis to identification of definition-clear paths between a potentially matched definition and use. We do not need to compute aliases for all possible behaviors, but only along particular control flow paths. The risk of underestimating alias sets in a local analysis is acceptable considering the application in choosing good test cases rather than offering hard guarantees of a property.
- In the cgi decode example we have made use of information that would require either extra guidance from the test designer or a sophisticated tool for data flow and alias analysis. We may know, from a global analysis, that the parameters encoded and decoded never refer to the same or overlapping memory regions, and we may infer that initially eptr and dptr likewise refer to disjoint regions of memory, over the whole range of values that the two pointers take. Lacking this information, a simple static data flow analysis might consider *dptr a potential alias of *eptr and might therefore consider the assignment *dptr = *eptr a potential definition of both *dptr and *eptr. These spurious definitions would give rise to infeasible DU pairs, which produce test obligations that can never be satisfied. A local analysis that instead assumes (without verification) that
*eptr and *dptr are distinct could fail to require an important test case if they can be aliases. Such underestimation may be preferable to creating too many infeasible test obligations.
- A good alias analysis can greatly improve the applicability of data flow testing but cannot eliminate all problems. Undisciplined use of dynamic access to storage can make precise alias analysis extremely hard or impossible. For example, the use of pointer arithmetic in the program fragment of Figure 13.3 results in aliases that depend on the way the compiler arranges variables in memory.

<!-- p.265 -->
- The Infeasibility Problem

#### The Infeasibility Problem
Not all elements of a program are executable, as discussed in Section 12.8 of Chapter 12. The path-oriented nature of data flow testing criteria aggravates the problem since infeasibility creates test obligations not only for isolated unexecutable elements, but also for infeasible combinations of feasible elements.
Complex data structures may amplify the infeasibility problem by adding infeasible paths as a result of alias computation. For example, while we can determine that x[i]
is an alias of x[j] exactly when i = j, we may not be able to determine whether i can be equal to j in any possible program execution.
Fortunately, the problem of infeasible paths is usually modest for the all definitions and all DU pairs adequacy criteria, and one can typically achieve levels of coverage comparable to those achievable with simpler criteria like statement and branch adequacy during unit testing. The all DU paths adequacy criterion, on the other hand, often requires much larger numbers of control flow paths. It presents a greater problem in distinguishing feasible from infeasible paths and should therefore be used with discretion.

#### Open Research Issues
Data flow test adequacy criteria are close to the border between techniques that can be applied at low cost with simple tools and techniques that offer more power but at much higher cost. While in principle data flow test coverage can be applied at modest cost (at least up to the all DU adequacy criterion), it demands more sophisticated tool support than test coverage monitoring tools based on control flow alone.
Fortunately, data flow analysis and alias analysis have other important applications.
Improved support for data flow testing may come at least partly as a side benefit of research in the programming languages and compilers community. In particular, finding a good balance of cost and precision in data flow and alias analysis across procedure boundaries (interprocedural or "whole program" analysis) is an active area of research.
The problems presented by pointers and complex data structures cannot be ignored.
In particular, modern object-oriented languages like Java use reference semantics — an object reference is essentially a pointer — and so alias analysis (preferably interprocedural) is a prerequisite for applying data flow analysis to object-oriented programs.

#### Further Reading
The concept of test case selection using data flow information was apparently first suggested in 1976 by Herman [Her76], but that original paper is not widely accessible. The more widely known version of data flow test adequacy criteria was developed independently by Rapps and Weyuker [RW85] and by Laski and Korel [LK83]. The variety of data flow testing criteria is much broader than the handful of criteria described in this chapter; Clarke et al. present a formal comparison of several criteria [CPRZ89]. Frankl

<!-- p.266 -->
Data Flow Testing and Weyuker consider the problem of infeasible paths and how they affect the relative power of data flow and other structural test adequacy criteria [FW93].
- Marx and Frankl consider the problem of aliases and application of alias analysis on individual program paths [MF96]. A good example of modern empirical research on costs and effectiveness of structural test adequacy criteria, and data flow test coverage in particular, is Frankl and Iakounenko [FI98].

#### Related Topics
The next chapter discusses model-based testing. Section 14.4 shows how control and data flow models can be used to derive test cases from specifications. Chapter 15 illustrates the use of data flow analysis for structural testing of object oriented programs.
- Readers interested in the use of data flow for program analysis can proceed with
Chapter 19.

#### Exercises
13.1. Sometimes a distinction is made between uses of values in predicates (p-uses)
- and other "computational" uses in statements (c-uses). New criteria can be de- fined using that distinction, for example:
all p-use some c-use: for all definitions and uses, exercise all (def, p-use) pairs and at least one (def, c-use) pair all c-use some p-use: for all definitions and uses, exercise all (def, c-use) pairs and at least one (def, p-use) pair
- (a) provide a precise definition of these criteria.
- (b) describe the differences in the test suites derived applying the different cri- teria to function cgi decode in Figure 13.1.
13.2. Demonstrate the subsume relation between all p-use some c-use, all c-use some
- p-use, all DU pairs, all DU paths and all definitions.
13.3. How would you treat the buf array in the transduce procedure shown in Fig-
- ure 16.1?
