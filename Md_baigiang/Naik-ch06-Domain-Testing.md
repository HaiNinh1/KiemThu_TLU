# Naik & Tripathy — Software Testing and Quality Assurance: Theory and Practice — Chương 6: Domain Testing

> Nguồn: `SOFTWARE TESTING AND QUALITY ASSURANCE,Theory and Practice - KSHIRASAGAR NAIK.pdf` — trang 167–189 (PDF 648 trang).
> Chuyển đổi **gần như nguyên văn**. `<!-- p.N -->` = số trang PDF gốc.

---

<!-- p.167 -->

#### Domain Testing
- Even granting that the genius subjected to the test of critical inspection emerges free from all error, we should consider that everything he has discovered in a given domain is almost nothing in comparison with what is left to be discovered.
- — Santiago Ram´on y Cajal

#### DOMAIN ERROR
Two fundamental elements of a computer program are input domain and program paths. The input domain of a program is the set of all input data to the program. A program path is a sequence of instructions from the start of the program to some point of interest in the program. For example, the end of the program is a point of interest. Another point of interest is when the program waits to receive another input from its environment so that it can continue its execution. In other words, a program path, or simply path, corresponds to some flow of control in the program.
A path is said to be feasible if there exists an input data which causes the program to execute the path. Otherwise, the path is said to be infeasible.
- Howden [1] identified two broad classes of errors, namely, computation error and domain error, by combining the concepts of input data and program path. The two kinds of errors have been explained in the following.
- Computation Error: A computation error occurs when a specific input data causes the program to execute the correct, i.e., desired path, but the output value is wrong. Note that the output value can be wrong even if the desired path has been executed. This can happen due to a wrong function being executed in an assignment statement. For example, consider a desired path containing the statement result = f(a, b), where a and b are input values.
- A computation error may occur if the statement is replaced by a faulty one, such as result = f(b, a). Therefore, the result of executing the path can be erroneous because of a fault in the assignment statement, and this can happen in spite of executing a correct path.
Software Testing and Quality Assurance: Theory and Practice, Edited by Kshirasagar Naik and Priyadarshi Tripathy
Copyright © 2008 John Wiley & Sons, Inc.

<!-- p.168 -->
- DOMAIN TESTING
- Domain Error: A domain error occurs when a specific input data causes the program to execute a wrong, that is, undesired, path in the program.
- An incorrect path can be selected by a program if there is a fault in one or more of the conditional statements in the program. Let us consider a conditional statement of the form if (p) then f1() else f2(). If there is a fault in the formulation of the predicate p, then the wrong function call is invoked, thereby causing an incorrect path to be executed.
- The above two kinds of program errors lead us to view a computer program as performing an abstract mapping function as follows. Ideally, for each input value, the program assigns a program path to execute; the same program path can be exclusively assigned (i.e., executed) for a subset of the input values. Here, the subset of the input values causing the same path to be executed is referred to an input domain or subdomain. Thus, the program is said to map a domain to a path within itself. Since there are a large number of values in the input domain of the program and there are a large number of paths in a program, we can view a program as partitioning the input space into a finite number of subdomains and assigning a distinct program path to each of the input subdomains.
- We further explain the concept of program domains using Figure 6.1. The set D is the entire input set of a program P (Figure 6.1a). We call D the domain of the entire program. Set D can be an infinite set, and P may not have different computation behavior for each element of D. Instead, P may perform the same computation for all the elements in a certain subset of D. For example, as shown in Figure 6.1b, P performs five different computations, one for each subset D1,
. . . , D5. It may be noted that the partition of D is not visible outside P. Instead,
P has a conceptual, in-built mechanism, as illustrated in Figure 6.1c, to decide the computation method needed to choose a specific branch when P is invoked with a certain input. Such an input classifier may not exist in a program in a single, clearly identifiable form. The concept can exist as an entity as a cross-cutting concept; it is cross-cutting because portions of the input classifier can be found in different program modules. We show five different computations, computation for
D1 through computation for D5, for subsets D1, . . . , D5, respectively (Figure 6.1c).
The part of P that decides what computation to invoke for a given element of D is called an input classifier. We remind the reader that the structure of a program may not resemble the case we have shown inside the larger circle in Figure 6.1c.
The figure simply denotes the fact that a program does different computations for different subsets of its input domain. Programs perform input classification through sequences of predicates, though an input classifier may not exist as a single module.
- Therefore, a program will perform the wrong computation if there are faults in the input classification portion. With the above backdrop, we define the following two terms:
- A domain is a set of input values for which the program performs the same computation for every member of the set. We are interested in maximal domains such that the program performs different computations on adjacent domains.

<!-- p.169 -->
- 6.2 TESTING FOR DOMAIN ERRORS
- Program output
- Input domain D
- Program P
- (a)
- Input domain D
- D1
D3
- Program output
- Program P
- D2
- D4
- D5
- (b)
- Program P
- Computation
- Input domain D for D1
- D1
- Conceptual
D3
- Program output
- : input
- D2
- : classifier
- D4
- D5
- Computation for D5
- (c)
Figure 6.1
- Illustration of the concept of program domains.
- A program is said to have a domain error if the program incorrectly performs input classification. Assuming that adjacent domains perform dif- ferent computations, a domain error will cause the program to produce incorrect output.

#### TESTING FOR DOMAIN ERRORS
The idea of domain testing was first studied by White and Cohen in 1978 [2, 3].
There is a fundamental difference between flow graph–based testing techniques and domain testing. By flow graph we mean control flow graph and data flow graph. The difference is explained as follows:
- Select paths from a control flow graph or a data flow graph to satisfy certain coverage criteria. To remind the reader, the control flow coverage

<!-- p.170 -->
- DOMAIN TESTING criteria are statement coverage, branch coverage, and predicate coverage.
- Similarly, the criteria studied to cover the definition and use aspects of variables in a program are all-defs, all-c-uses, all-p-uses, and all-uses, to name a few. The path predicates were analyzed to derive test data. While selecting paths and the corresponding test data, no assumption is made regarding the actual type of faults that the selected test cases could poten- tially uncover, that is, no specific types of faults are explicitly considered for detection.
- Domain testing takes an entirely new approach to fault detection. One defines a category of faults, called domain errors, and selects test data to detect those faults. If a program has domain errors, those will be revealed by the test cases.
- We discuss the following concepts in detail:
- Sources of Domains: By means of an example program, we explain how program predicates behave as an input classifier.
- Types of Domain Errors: We explain how minor modifications to pro- gram predicates, which can be interpreted as programming defects, can lead to domain errors.
- Selecting Test Data to Reveal Domain Errors: A test selection criterion is explained to pick input values. The test data so chosen reveal the specific kinds of domain errors.

#### SOURCES OF DOMAINS
Domains can be identified from both specifications and programs. We explain a method to identify domains from source code using the following steps:
- Draw a control flow graph from the given source code.
- Find all possible interpretations of the predicates. In other words, express the predicates solely in terms of the input vector and, possibly, a vector of constants. The reader may note that a predicate in a program may have multiple interpretations, because control may arrive at a predicate node via different paths.
- Analyze the interpreted predicates to identify domains.
In the following, we explain the above procedure to identify domains. We show an example C function in Figure 6.2 to illustrate a procedure to identify domains.
- The function accepts two inputs x and y and returns an integer. A control flow graph representation of codedomain() is shown in Figure 6.3. The two predicates in the two if() statements have been represented by nodes 3 and 6 in Figure 6.3.
The predicate
- P1 : c > 5

<!-- p.171 -->
- 6.3 SOURCES OF DOMAINS int codedomain(int x, int y){
- int c, d, k c = x + y;
if (c > 5) d = c - x/2;
else d = c + x/2;
if (d >= c + 2) k = x + d/2;
else k = y + d/4;
return(k);
}
Figure 6.2
- A function to explain program domains.
in the first if() statement has just one interpretation, namely,
- x + y > 5
- P1 :
because program control reaches the if() statement via only one path from the initial node. However, predicate
- Initialize: x, y c = x + y x + y > 5
- P1
- P1:
- False
- True c > 5 d = c + x/2 d = c −x/2
P1:
- P1:
- False
- True
- P2
- False
- True x ≥ 4 x ≤− 4
- P2:
P2:
- d > = c + 2 k = y + d/4 k = x + d/2 return (k)
Figure 6.3
- Control flow graph representation of the function in Figure 6.2.

<!-- p.172 -->
- DOMAIN TESTING d ≥c + 2
- P2 :
in the second if() statement gets two interpretations, because program control can reach the second if() statement along two paths: (i) when the first if() evaluates to true and (ii) when the first if() evaluates to false. These two interpretations are summarized in Table 6.1.
- We explain a procedure to obtain domains from the interpretations of P1 and
P2 (Figure 6.3). We show a two-dimensional grid labeled x and y in Figure 6.4.
The grid size is large enough to show all the domains of the program under consideration. We consider the predicate nodes of the control flow graph one by one (Figure 6.3). Predicate P1 divides the grid into two regions. The P1 boundary is shown by a straight line represented by the equality x + y = 5. All the points above, but excluding this line, satisfy predicate P1.
TABLE 6.1
- Two Interpretations of Second if()
Statement in Figure 6.2
Evaluation of
- Interpretation of
- P1
- P2 x ≤−4
- True x ≥4
- False
- TT
- TF
- P2 (P1 = False)
- P1
- P2 (P1 = True)
y
−1
- FF
- FT
−6
−7
- −7 −6
- −4
- −1 x
Figure 6.4
- Domains obtained from interpreted predicates in Figure 6.3.

<!-- p.173 -->
- 6.4 TYPES OF DOMAIN ERRORS
- Next, we consider the two interpretations of predicate P2. For P1 = True,
P2 has the following interpretation
- x ≤−4
- P2 :
Therefore, P2 further divides the area, or set of points, defined by P1 = True into two sets corresponding to its two truth values. The P2 boundary, when P1 evaluates to true, is represented by the straight line x = −4. The area to the left of the P2 boundary and above the P1 boundary corresponds to P1P2 = TT, and the area to the right of the P2 boundary and above the P1 boundary corresponds to P1P2 = TF.
- For P1 = False, P2 has the following interpretation:
- P2 : x > 4
In other words, P2 further divides the area, or set of points, defined by P1 = False into two sets corresponding to its two truth values. The P2 boundary, when P1 evaluates to false, is represented by the straight line x = 4. The area to the right of the P2 boundary and below the P1 boundary corresponds to P1P2 = FT, and the area to the left of the P2 boundary and below the P1 boundary corresponds to
P1P2 = FF in Figure 6.4.
- The reader may note that if a program contains k predicates in a sequence, the maximum number of domains obtained is 2k. In practice, the number of domains obtained is much smaller than 2k, because certain combinations of truth values of those k predicates may not hold simultaneously.

#### TYPES OF DOMAIN ERRORS
The reader may recall the following properties of a domain:
- A domain is a set of values for which the program performs identical computations.
- A domain can be represented by a set of predicates. Individual elements of the domain satisfy the predicates of the domain.
Example: The domain TT in Figure 6.4 is mathematically represented by the set of predicates shown in Figure 6.5.
- A domain is defined, from a geometric perspective, by a set of constraints called boundary inequalities. Properties of a domain are discussed in terms of the properties of its boundaries as follows:
- x + y > 5
- ≡True
P1:
- x < = −4
- ≡True
P2:
- Predicates defining the TT domain in Figure 6.4.
Figure 6.5

<!-- p.174 -->
- DOMAIN TESTING
- Closed Boundary: A boundary is said to be closed if the points on the bound- ary are included in the domain of interest.
- Example: Consider the domain TT in Figure 6.4 and its boundary defined by the inequality x ≤−4
- P2 :
- The above boundary is a closed boundary of the domain TT.
- Open Boundary: A boundary is said to be open if the points on the boundary do not belong to the domain of interest.
- Example: Consider the domain TT in Figure 6.4 and its boundary defined by the inequality x + y > 5
- P1 :
- The above boundary is an open boundary of the domain TT. The reader may notice that it is the equality symbol ( = ) in a relational operator that determines whether or not a boundary is closed. If the relational operator in a boundary inequality has the equality symbol in it, then the boundary is a closed boundary; otherwise it is an open boundary.
- Closed Domain: A domain is said to be closed if all of its boundaries are closed.
- Open Domain: A domain is said to be open if some of its boundaries are open.
- Extreme Point: An extreme point is a point where two or more boundaries cross.
- Adjacent Domains: Two domains are said to be adjacent if they have a boundary inequality in common.
- A program path will have a domain error if there is incorrect formulation of a path predicate. After an interpretation of an incorrect path predicate, the path predicate expression causes a boundary segment to
- be shifted from its correct position or
- have an incorrect relational operator.
A domain error can be caused by
- an incorrectly specified predicate or
- an incorrect assignment which affects a variable used in the predicate.
- Now we discuss different types of domain errors:

<!-- p.175 -->
- 6.4 TYPES OF DOMAIN ERRORS
- Closure Error: A closure error occurs if a boundary is open when the inten- tion is to have a closed boundary, or vice versa. Some examples of closure error are:
- The relational operator ≤is implemented as < .
- The relational operator < is implemented as ≤.
- Shifted-Boundary Error: A shifted-boundary error occurs when the imple- mented boundary is parallel to the intended boundary. This happens when the constant term of the inequality defining the boundary takes up a value different from the intended value. In concrete terms, a shifted-boundary error occurs due to a change in the magnitude or the sign of the constant term of the inequality.
- Example: Consider the boundary defined by the following predicate
- (Figure 6.4): x + y > 5
- P1 :
- If the programmer's intention was to define a boundary represented by the predicate
- P ′ x + y > 4
- 1 : then the boundary defined by P1 is parallel, but not identical, to the bound- ary defined by P ′
- Tilted-Boundary Error: If the constant coefficients of the variables in a pred- icate defining a boundary take up wrong values, then the tilted-boundary error occurs.
- Example: Consider the boundary defined by the following predicate
- (Figure 6.4): x + y > 5
- P1 :
- If the programmer's intention was to define a boundary represented by the predicate
- P ′′ x + 0.5y > 5
- 1 : then the boundary defined by P1 is tilted with respect to the boundary defined by P ′′
- The reader may recall that for all the data points in a domain the program performs identical computations. It is not difficult to notice that input data points fall in the wrong domain if there is a closure defect, a shifted boundary, or a tilted boundary. Assuming that domains are maximal in size in the sense that adjacent domains perform different computations, a program will produce a wrong outcome because of wrong computations performed on those input data points which fall in the wrong domains.

<!-- p.176 -->
- DOMAIN TESTING

#### ON AND OFF POINTS
In domain testing a programmer targets domain errors where test cases are designed with the objective of revealing the domain errors as discussed in Section 6.4.
Therefore, it is essential that we consider an important characteristic of domain errors, stated as follows: Data points on or near a boundary are most sensitive to domain errors. In this observation, by sensitive we mean data points falling in the wrong domains. Therefore, the objective is to identify the data points that are most sensitive to domain errors so that errors can be detected by executing the program with those input values. In the following, we define two kinds of data points near domain boundaries, namely, ON point and OFF point:
- ON Point: Given a boundary, an ON point is a point on the boundary or
- "very close" to the boundary.
- This definition suggests that we can choose an ON point in two ways.
- Therefore, one must know when to choose an ON point in which way:
- If a point can be chosen to lie exactly on the boundary, then choose such a point as an ON point. If the boundary inequality leads to an exact solution, choose such an exact solution as an ON point.
- If a boundary inequality leads to an approximate solution, choose a point very close to the boundary.
Example: Consider the following boundary inequality. This inequality is not related to our running example of Figure 6.4.
- x + 7y ≥6
- PON1 :
For x = −1, the predicate PON1 leads to an exact solution of y = 1. Therefore, the point (−1, 1) lies on the boundary.
- However, if we choose x = 0, the predicate PON1 leads to an approximate solution of y in the form of y = 0.8571428 . . . . Since y does not have an exact solution, we either truncate it to 0.857 or round it off to 0.858. We notice that the point (0, 0.857) does not satisfy the predicate PON1, whereas the point (0, 0.858)
does. Thus, (0, 0.858) is an ON point which lies very close to the PON1 boundary.
Example: Consider a domain with the following open boundary:
- x + 7y < 6
- PON2 :
Points lying exactly on the boundary defined by the predicate
- P ′ x + 7y = 6
- ON2 :
are not a part of the domain under consideration. The point (−1, 1) lies exactly on the boundary P ′
- ON2 and is an ON point. Note that the point (−1, 1) is not a part of the domain under consideration. Similarly, the point (0, 0.858), which is almost on the boundary, that is, very close to the boundary, is an ON point and it lies outside the domain of interest.

<!-- p.177 -->
- 6.5 ON AND OFF POINTS
- OFF Point: An OFF point of a boundary lies away from the boundary.
- However, while choosing an OFF point, we must consider whether a boundary is open or closed with respect to a domain:
- If the domain is open with respect to the boundary, then an OFF point of that boundary is an interior point inside the domain within an ϵ-distance from the boundary.
- If the domain is closed with respect to the boundary, then an OFF point of that boundary is an exterior point outside the boundary within an ϵ-distance. The symbol ϵ denotes an arbitrarily small value.
Example: Consider a domain D1 with a closed boundary as follows:
- x + 7y ≥6
- POFF1 :
Since the boundary is closed, an OFF point lies outside the domain; this means that the boundary inequality is not satisfied. Note that the point (−1, 1) lies exactly on the boundary and it belongs to the domain. Therefore, (−1, 1) is not an OFF point. However, the point (−1, 0.99) lies outside the domain, and it is not a part of the domain under consideration. This is easily verified by substituting x = −1 and y = 0.99 in the above POFF1 inequality which produces a value of 5.93. Therefore, (−1, 0.99) is an OFF point.
Example: Consider a domain D2 which is adjacent to domain D1 in the above example with an open boundary as follows:
- x + 7y < 6
- POFF2 :
It may be noted that we have obtained POFF2 from POFF1 by simply reversing the ≥inequality. Since the POFF2 boundary is open, an OFF point lies inside the domain. It can be easily verified that the point (−1, 0.99) lies inside D2, and hence it is an OFF point for domain D2 with respect to boundary POFF2.
- The above ideas of ON and OFF points lead to the following conclu-

**Summary** sions:
- While testing a closed boundary, the ON points are in the domain under test, whereas the OFF points are in an adjacent domain.
- While testing an open boundary, the ON points are in an adjacent domain, whereas the OFF points are in the domain being tested.
The above ideas have been further explained in Figure 6.6, which shows two domains D1 and D2 defined by predicates x < 4 and x ≥4, respectively. Therefore, the actual boundary is defined by the following predicate:
- x = 4
- PON,OFF :
In the figure, we show two ON points A and B, where A lies exactly on the boundary and B lies "very close" to the boundary. Therefore, we have A = 4 and

<!-- p.178 -->
- DOMAIN TESTING
- Boundary:
- Open with respect to D1
- Closed with respect to D2
- Domain D1 (x < 4)
- Domain D2 (x ≥ 4)
- Bx
- Cx x axix
ε x
- A
- ON point for D1 and D2 (very close to boundary)
- ON point for D1 and D2 (lying exactly on boundary)
OFF point for D1 and D2 (lying away from boundary)
Figure 6.6
- ON and OFF points.
B = 4.00001, for example. We show an OFF point C lying in D1 away from the boundary. Point C = 3.95 lies inside domain D1 and outside domain D2.

#### TEST SELECTION CRITERION
In this section, we explain a criterion for test selection and show that test data so selected reveal the domain errors identified in Section 6.4. Before we explain the selection criterion, we state the assumptions made in domain testing as follows:
- A program performs different computations in adjacent domains. If this assumption does not hold, then data points falling in the wrong domains may not have any influence on program outcome, and therefore failures will not be observed.
- Boundary predicates are linear functions of input variables. This is not a strong assumption given that most of the predicates in real-life programs are linear. This is because programmers can easily visualize linear predicates and use them.

<!-- p.179 -->
- 6.6 TEST SELECTION CRITERION
We present the following criterion for domain testing and show that test data selected using this criterion reveal domain errors:
- Test Selection Criterion: For each domain and for each boundary, select three points A, C, and B in an ON–OFF–ON sequence.
This criterion generates test data that reveal domain errors. Specifically, the following kinds of errors are considered:
- 1. Closed inequality boundary a. Boundary shift resulting in a reduced domain b. Boundary shift resulting in an enlarged domain c. Boundary tilt d. Closure error
- 2. Open inequality boundary a. Boundary shift resulting in a reduced domain b. Boundary shift resulting in an enlarged domain c. Boundary tilt d. Closure error
- 3. Equality boundary
In our analysis below, we consider two adjacent domains D1 and D2. We assume that the program computation associated with D1 and D2 are f 1 and f 2, respectively, and f 1̸ = f 2.
- 1a (Closed Inequality) Boundary Shift Resulting in Reduced Domain: The boundary between the two domains D1 and D2 has shifted by a certain amount (see Figure 6.7). The figure shows the actual boundary between the two domains and an arbitrary position of the expected boundary. One must remember that we do not know the exact position of the expected boundary. The expected boundary has been shown only to explain that the actual boundary has moved away from the expected boundary for conceptual understanding of boundary shift. The boundary between the two domains is closed with respect to domain D1. Therefore, the two
- Expected boundary
- D2, f2
- C x x x
- B
- A
- Actual boundary
- (closed with respect to D1)
- D1, f1
Figure 6.7
- Boundary shift resulting in reduced domain (closed inequality).

<!-- p.180 -->
- DOMAIN TESTING
ON points A and B belong to domain D1, and the OFF point C belongs to domain
D2. Hence the actual output from the program corresponding to test data A, B, and C are f 1(A), f 1(B), and f 2(C), respectively. It is obvious from Figure 6.7 that in the absence of any boundary shift all the test points belong to domain D1.
Therefore, the expected output corresponding to test data A, B, and C are f 1(A), f 1(B), and f 1(C), respectively. These outputs are listed in Table 6.2. We observe, by comparing the second and the third columns of Table 6.2, that the actual output and the expected output are not identical for data point C. Hence, data point C reveals the shifted-boundary fault.
- It is important to understand the following at this point:
- We do not need to know the exact position of the expected boundary. This is because what we actually need are the expected program outcomes in response to the three data points A, B, and C, which can be computed from the specification of a program without explicitly finding out the expected boundary.
- All three data points A, B, and C need not reveal the same fault. Our purpose is to show that test data selected according to the stated criterion reveal all domain errors. The purpose is satisfied if at least one data point reveals the fault. Different elements of the set {A, B, C} reveal different kinds of domain errors.
- If point C is away from the boundary by a magnitude of ϵ, then a bound- ary shift of magnitude less than ϵ cannot be detected. This is because the expected output f 2(C) is identical to the actual output f 2(C).
- 1b (Closed Inequality) Boundary Shift Resulting in Enlarged Domain: To detect this fault, we use Figure 6.8, where the boundary between the two domains
D1 and D2 has shifted from its expected position such that the size of the domain
D1 under consideration has enlarged. Once again, we do not know the exact position of the expected boundary. The boundary between the two domains is closed with respect to domain D1. Therefore, the two ON points A and B belong to domain D1, and the OFF point C belongs to domain D2. Hence the actual outputs from the program corresponding to test data A, B, and C are f 1(A), f 1(B), and f 2(C), respectively. From Figure 6.8 it is clear that, in the absence of any boundary shift, all the test points belong to domain D2. Therefore, the expected outputs corresponding to test data A, B, and C are f 2(A), f 2(B), and f 2(C), respectively. We observe from Table 6.3 that the actual output and the expected output are not identical for data points A and B. Hence, data points A and B
TABLE 6.2
- Detection of Boundary Shift Resulting in Reduced Domain (Closed Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 1(A)
f 1(A)
- No
- B f 1(B)
f 1(B)
- No
- C f 2(C)
f 1(C)
- Yes

<!-- p.181 -->
- 6.6 TEST SELECTION CRITERION
- D2, f2
- Actual boundary
- C x
- (closed with respect to D1) x x
- A
- B
- D1, f1
- Expected boundary
Figure 6.8
- Boundary shift resulting in enlarged domain (closed inequality).
TABLE 6.3
- Detection of Boundary Shift Resulting in Enlarged Domain (Closed Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 1(A)
f 2(A)
- Yes
- B f 1(B)
f 2(B)
- Yes
- C f 2(C)
f 2(C)
- No reveal the shifted-boundary fault. If the magnitude of the shift is less than ϵ—the magnitude by which the OFF point is away from the boundary—the boundary shift cannot be detected by these test data.
- 1c (Closed Inequality) Boundary Tilt: In Figure 6.9 the boundary between the two domains D1 and D2 has tilted by an appreciable amount. The boundary between the two domains is closed with respect to domain D1. Therefore, the two
ON points A and B belong to domain D1, and the OFF point C belongs to domain
D2. Hence the actual outputs from the program corresponding to test data A, B, and C are f 1(A), f 1(B), and f 2(C), respectively. It is clear from Figure 6.9 that in the absence of any boundary tilt test point A falls in domain D1 and test points
B and C fall in domain D2. Therefore, the expected outputs corresponding to test
- Expected boundary
- D2, f2
- C x x x
- A
- B
- Actual boundary
- (closed with respect to D1)
- D1, f1
Figure 6.9
- Tilted boundary (closed inequality).

<!-- p.182 -->
- DOMAIN TESTING data A, B, and C are f 1(A), f 2(B), and f 2(C), respectively. By comparing the second and the third columns of Table 6.4 we observe that the actual output and the expected output are not identical for test point B. Hence, test point B reveals the tilted-boundary fault.
- 1d (Closed Inequality) Closure Error: The expected boundary between the two domains in Figure 6.10 is closed with respect to domain D1. However, in an actual implementation, it is open with respect to D1, resulting in a closure error.
The boundary between the two domains belongs to domain D2. The two ON points
A and B belong to domain D2, and the OFF point C belongs to domain D1. Hence the actual outputs from the program corresponding to test data A, B, and C are f 2(A), f 2(B), and f 1(C), respectively. In the absence of any closure error all three test points A, B and C fall in domain D1. These outputs are listed in Table 6.5.
By comparing the second and the third columns of Table 6.5 we observe that the actual output and the expected output are not identical for data points A and B.
Therefore, data points A and B reveal the closure boundary fault.
- 2a (Open Inequality) Boundary Shift Resulting in Reduced Domain: To explain the detection of this type of error, we use Figure 6.11, where the boundary between the two domains D1 and D2 has shifted by a certain amount. The boundary between the two domains is open with respect to domain D1. Therefore, the two ON points A and B belong to domain D2, and the OFF point C belongs to domain D1. Hence the actual outputs from the program corresponding to test data A, B, and C are f 2(A), f 2(B), and f 1(C), respectively. It is obvious from
Figure 6.11 that, in the absence of any boundary shift, all the test points belong to domain D1. Therefore, the expected outputs corresponding to test data A, B,
TABLE 6.4
- Detection of Boundary Tilt (Closed Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 1(A)
f 1(A)
- No
- B f 1(B)
f 2(B)
- Yes
- C f 2(C)
f 2(C)
- No
- D2, f2
- Expected boundary
- (closed with respect to D1)
x
- x
- B
A
- x
- Actual boundary
- C
- (open with respect to D1)
- D1, f1
Figure 6.10
- Closure error (closed inequality).

<!-- p.183 -->
- 6.6 TEST SELECTION CRITERION
TABLE 6.5
- Detection of Closure Error (Closed Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 2(A)
f 1(A)
- Yes
- B f 2(B)
f 1(B)
- Yes
- C f 1(C)
f 1(C)
- No
- Expected boundary
- D2, f2 x x
- B
- A x C
- Actual boundary
- (open with respect to D1)
- D1, f1
Figure 6.11
- Boundary shift resulting in reduced domain (open inequality).
and C are f 1(A), f 1(B), and f 1(C), respectively. By comparing the second and third columns of Table 6.6 we observe that the actual output and the expected output are not identical for the data point C. Therefore, data point C reveals the shifted-boundary fault.
- 2b (Open Inequality) Boundary Shift Resulting in Enlarged Domain: We use
Figure 6.12 to explain the detection of this kind of errors. The boundary between the two domains D1 and D2 has shifted to enlarge the size of the domain D1 under consideration. The boundary between the two domains is open with respect to domain D1. Therefore, the two ON points A and B belong to domain D2, and the OFF point C belongs to domain D1. Hence the actual outputs from the program corresponding to test data A, B, and C are f 2(A), f 2(B), and f 1(C), respectively.
It follows from Figure 6.12 that, in the absence of any boundary shift, all the test points belong to domain D2. Therefore, the expected outputs corresponding to test data A, B, and C are f 2(A), f 2(B), and f 2(C), respectively. These outputs
TABLE 6.6
- Detection of Boundary Shift Resulting in Reduced Domain (Open Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 2(A)
f 1(A)
- Yes
- B f 2(B)
f 1(B)
- Yes
- C f 1(C)
f 1(C)
- No

<!-- p.184 -->
- DOMAIN TESTING
- D2, f2
- Actual boundary
- (open with respect to D1)
x
- x x
A
- B
- C
- Expected boundary
- D1, f1
Figure 6.12
- Boundary shift resulting in enlarged domain (open inequality).
are listed in Table 6.7. From Table 6.7 we observe that data point C reveals the shifted-boundary fault.
- 2c (Open Inequality) Boundary Tilt: We explain the boundary tilt fault by referring to Figure 6.13, where the boundary between the two domains D1 and
D2 has tilted. Once again, we do not know the exact position of the expected boundary. The boundary between the two domains is open with respect to domain
D1. Therefore, the two ON points A and B belong to domain D2, and the OFF point
C belongs to domain D1. Hence the actual outputs from the program corresponding to test data A, B, and C are f 2(A), f 2(B), and f 1(C), respectively. Figure 6.13 shows that in the absence of any boundary tilt test points A and C fall in domain D1, and test point B falls in domain D2. Therefore, the expected outputs corresponding to test data A, B, and C are f 1(A), f 2(B), and f 1(C), respectively. We compare the second and third columns of Table 6.8 to observe that the actual output and the expected output are not identical for the test point A. Hence, the test point A reveals the tilted-boundary fault.
- 2d (Open Inequality) Closure Error: Detection of this kind of fault is explained by using the two domains of Figure 6.14, where the expected boundary between the two domains is open with respect to domain D1. However, in an actual implementation it is closed with respect to D1, resulting in a closure error.
The two ON points A and B belong to domain D1, and the OFF point C belongs to domain D2. Hence the actual outputs from the program corresponding to test data A, B, and C are f 1(A), f 1(B), and f 2(C), respectively. Figure 6.14 shows that, in the absence of any closure error, all three test points A, B and C fall in domain D2. Table 6.9 shows the actual outputs and the expected outputs. By
TABLE 6.7
- Detection of Boundary Shift Resulting in Enlarged Domain (Open Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 2(A)
f 2(A)
- No
- B f 2(B)
f 2(B)
- No
- C f 1(C)
f 2(C)
- Yes

<!-- p.185 -->
- 6.6 TEST SELECTION CRITERION
- D2, f2
- Expected boundary x x
- B
- Actual boundary
A
- x
- C
- (open with respect to D1)
- D1, f1
Figure 6.13
- Tilted boundary (open inequality).
TABLE 6.8
- Detection of Boundary Tilt (Open Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 2(A)
f 1(A)
- Yes
- B f 2(B)
f 2(B)
- No
- C f 1(C)
f 1(C)
- No comparing the second and the third columns of Table 6.9 we observe that the actual output and the expected output are not identical for data points A and B.
Therefore, data points A and B reveal the closure boundary fault.
- 3. Equality Boundary: Sometimes a domain may consist of an equality boundary sandwiched between two open domains, as shown in Figure 6.15, where D1 and D2 are two domains open with respect to their common equality boundary. In this case, to test the common boundary, we choose two ON points A and B on the boundary and two OFF points C and D—one in each open domain.
- D2, f2
- Expected boundary
- (open with respect to D1) x C x x
- B
- A
- Actual boundary
- (closed with respect to D1)
- D1, f1
Figure 6.14
- Closure error (open inequality).

<!-- p.186 -->
- DOMAIN TESTING
TABLE 6.9
- Detection of Closure Error (Open Inequality)
Test Data
- Actual Output
- Expected Output
- Fault Detected
- A f 1(A)
f 2(A)
- Yes
- B f 1(B)
f 2(B)
- Yes
- C f 2(C)
f 2(C)
- No

#### SUMMARY
Two kinds of program errors, namely computation error and domain errors, were identified. A computation error occurs when an input value causes the program to execute the correct path, but the program output is incorrect due to a fault in an assignment statement. A domain error occurs when an input value causes the program to execute the wrong path. A program executes a wrong path because of faults in conditional statements. A program can be viewed as an abstract classifier that partitions the input domain into a finite number of subdomains such that a separate program path executes for each input subdomain. Thus, a program is seen to be mapping the input subdomains to its execution paths. Program subdomains can be identified by considering individual paths in the program and evaluating path predicates. Each subdomain, also called domain, is defined by a set of boundaries. Often input data points would fall in a wrong domain if there are faults in defining domain boundaries, thereby executing the wrong paths. Input domains were characterized by means of a few properties, such as closed boundary, open boundary, closed domain, open domain, extreme point, and adjacent domain. Next, three kinds of boundary errors, namely, closure error, shifted-boundary error, and tilted-boundary error, were identified. Given a domain and its boundaries, the concept of ON and OFF points were explained. Finally, a test selection criterion was defined to choose test points to reveal domain errors. Specifically, the selection criterion is as follows: For each domain and for each boundary, select three points
A, C, and B in an ON–OFF–ON sequence.
- Domain D3 defined by an equality boundary and associated computation f3 x
- Open
- B
- C
- D2, f2 x
- D x
- A x
- Open
- D1, f1
Figure 6.15
- Equality border.

<!-- p.187 -->
- LITERATURE REVIEW

#### LITERATURE REVIEW
Since White and Cohen proposed the concept of domain testing in 1978, it has been analyzed and extended in several ways. In 1982, Clarke, Hassell, and
Richardson [4] showed that some domain errors go undetected by the White and Cohen strategy. Next, they proposed a strategy, namely the V × V strategy, to improve domain testing. If a domain border under consideration contains V vertices, then the V × V strategy selects V ON points—one ON point as close as possible to each vertex—and V OFF points. The V OFF points are chosen at a uniform distance from the border. Zeil, Afifi, and White [5] introduced a domain testing strategy to detect linear errors in nonlinear predicate functions. A few other variants of domain testing have been proposed by White and Perera [6] and
Onoma, Yamaura, and Kobayashi [7].
- Zeil [8] considers domain errors that may be caused by faults in arithmetic and simple relational expressions. These expressions are restricted to floating-point or integer computations. Fault detection techniques, called perturbation techniques, are presented to reveal domain errors.
- Koh and Liu [9] have presented an approach for generating paths that test both the control flow and the data flow in implementations of communication protocols.
The protocols are assumed to be modeled as extended finite-state machines. The path selection approach consists of two steps: (i) select a set of paths to cover a data flow selection criterion and (ii) selectively augment the state transitions in the chosen set of paths with state check sequences so that control flow can be ensured and data flow coverage can be preserved. Augmentation of state transitions is performed by using the concept of effective domains.
- Jeng and Weyuker [10] have proposed a simplified domain testing strategy that is applicable to arbitrary types of predicates and detects both linear and nonlinear errors for both continuous and discrete variable spaces. Moreover, the strategy requires a constant number of test points. That is, the number of test points is independent of the dimension or the type of border or the number of vertices on the border under consideration. Their simplified technique requires us to generate one ON point and one OFF point for an inequality (i.e., ≤, < , ≥, or > ) border.
For an equality (i.e., = ) or nonequality (i.e.,̸ =) border, one ON and two OFF test points are required. The test generation technique requires (i) an ON point to lie on the border, (ii) an OFF point to lie outside the border, and (iii) an ON–OFF pair to be as close to each other as possible. Hajnal and Forgacs [11] have given an algorithm to generate ON–OFF points that can be used by the simplified domain testing strategy.
- In contrast, the test selection strategy of White and Cohen [3] requires the selection of N ON points in all cases, where N is the dimension of the input space, and the Clarke, Hassell, and Richardson [4] strategy requires the selection of V ON points, where V is the number of vertices on the border under consideration.
- Zhao, Lyu, and Min [12] have studied an approach to generate ON–OFF test points for character string predicate borders associated with program paths. They use the idea of program slicing [13] to compute the current values of variables in the

<!-- p.188 -->
- DOMAIN TESTING predicates. The same authors have shown in reference [14] that partition testing strategies are relatively ineffective in detecting faults related to small shifts in input domain boundary, and presented a different testing approach based on input domain analysis of specifications and programs.
- An elaborate treatment of domain testing can be found in the book by Beizer
[15]. Beizer explains how the idea of domains can be used in testing interfaces between program units.

#### REFERENCES
1. W. E. Howden. Reliability of the Path Analysis Testing Strategy. IEEE Transactions on Software
- Engineering, September 1976, pp. 208–215.
2. L. J. White and E. I. Cohen. A Domain Strategy for Computer Program Testing. Paper presented
- at the IEEE Workshop on Software Testing and Documentation, Fort Lauderdale, FL, 1978, pp.
3. L. J. White and E. I. Cohen. A Domain Strategy for Computer Program Testing. IEEE Transactions
- on Software Engineering, May 1980, pp. 247–257.
4. L. Clarke, H. Hassell, and D. Richardson. A Close Look at Domain Testing. IEEE Transactions on
- Software Engineering, July 1982, pp. 380–392.
5. S. J. Zeil, F. H. Afifi, and L. J. White. Detection Linear Errors via Domain Testing. ACM Trans-
- actions on Software Engineering and Methodology, October 1992, pp. 422–451.
6. L. J. White and I. A. Perera. An Alternative Measure for Error Analysis of the DomainTesting
- Strategy. In Proceedings of the ACM SIGSOFT/IEEE Workshop on Software Testing, Banff, Canada,
- IEEE Press, New York, 1986, pp. 122–131.
7. A. K. Onoma, T. Yamaura, and Y. Kobayashi. Practical Approaches to Domain Testing: Improve-
- ments and Generalization. In Proceedings of COMPSAC , Tokyo, IEEE Computer Society Press,
- Piscataway, NJ, 1987, pp. 291–297.
8. S. J. Zeil. Perturbation Technique for Detecting Domain Errors. IEEE Transactions on Software
- Engineering, June 1989, pp. 737–746.
9. L. S. Koh and M. T. Liu. Test Path Selection Based on Effective Domains. In Proceedings of the
- International Conference on Network Protocols, Boston, IEEE Computer Society Press, Piscataway,
- NJ, October 1994, pp. 64–71.
10. B. Jeng and E. J. Weyuker. A Simplified Domain Testing Strategy. ACM Transactions on Software
- Engineering and Methodology, July 1994, pp. 254–270.
11. A. Hajnal and I. Forgacs. An Applicable Test Data Generation Algorithm for Domain Errors.
- In Proceedings of the ACM SIGSOFT International Symposium on Software Testing and Analysis,
- Clearwater Beach, FL, ACM Press, New York, March 1998, pp. 63–72.
12. R. Zhao, M. R. Lyu, and Y. Min. Domain Testing Based on Character String Predicate. Paper
- presented at the Asian Test Symposium, Xian, China, IEEE Computer Society Press, Piscataway,
- NJ, 2003, pp. 96–101.
13. F. Tip. A Survey of Program Slicing Techniques. Journal of Programming Languages, September
- 1995, pp. 121–189.
14. R. Zhao, M. R. Lyu, and Y. Min. A New Software Testing Approach Based on Domain Anal-
- ysis of Specifications and Programs. In Proceedings of 14th Symposium on Software Reliability
- Engineering, Colorado, IEEE Computer Society Press, New York, 2003, pp. 60–70.
15. B. Beizer. Software Testing Techniques, 2nd ed. Van Nostrand Reinhold, New York, 1990.

**Exercises**
1. Explain what are computation error and domain error.
2. Give an example of code showing a domain error.

<!-- p.189 -->
- REFERENCES
- Y-axis
- D3
- D1
- −5
- X-axis
- (0, 0)
- D2
- −5
- Domains D1, D2, and D3.
Figure 6.16
3. Explain the difference between control flow–based testing and domain
- error–based testing.
4. Recall that the domain testing strategy requires us to select test points on and/or
- very close to domain boundaries. Why do we not select test points far from the boundaries?
5. Consider the three domains D1, D2, and D3 shown in Figure 6.16. Domain
- D3 consists of all those points lying on the indicated straight line. Assum- ing that the maximum X and Y span of all the three domains are [−5, 5]
and [−5, 5], respectively, give concrete values of test points for domain D3.
6. State four kinds of domain errors and explain how they occur.
7. Explain the following terms: closed boundary, open boundary, closed domain,
- open domain, extreme point, adjacent domain.
8. Explain the idea of ON points and OFF points.
9. Clearly explain the test selection criterion in domain-based testing and show
- the closed inequality error (boundary shift resulting in a reduced domain) is detected by the test points chosen by the selection criterion.
10. Identify some difficulties in applying the concept of domain testing to actual
- program testing.
