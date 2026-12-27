# @antv/g

## 6.3.5

### Patch Changes

- 4e869d8: perf: faster rendering in ES5 builds, especially for native ES2015 subclasses of G elements: call parent constructors directly instead of through Reflect.construct (Babel superIsCallableConstructor)
- 1eb8dac: fix(animation): settle ready and finished promises after cancellation with AbortError
- Updated dependencies [4e869d8]
- Updated dependencies [1016db5]
    - @antv/g-lite@2.7.4

## 6.3.4

### Patch Changes

- Updated dependencies [8fcee05]
    - @antv/g-lite@2.7.3

## 6.3.3

### Patch Changes

- de8f7d5: fix(web-animations-api): exact cubic-bezier easing (bezier-easing 3.2 solver), no backward jump on steep curves
- e723838: perf: update animation promises once per frame instead of once per started animation, so starting N animations in one task no longer costs O(N²) on the next frame
- Updated dependencies [12978b0]
    - @antv/g-lite@2.7.2

## 6.3.2

### Patch Changes

- Updated dependencies [cbdb2bf]
    - @antv/g-lite@2.7.1

## 6.3.1

### Patch Changes

- Updated dependencies [00d08e9]
- Updated dependencies [8df267d]
    - @antv/g-lite@2.7.0

## 6.3.0

### Minor Changes

- bff80a8: refactor: sub-package governance
- bff80a8: refactor: sub-package governance

### Patch Changes

- Updated dependencies [bff80a8]
- Updated dependencies [bff80a8]
    - @antv/g-lite@2.6.0

## 6.2.1

### Patch Changes

- Updated dependencies [a0b1656]
    - @antv/g-lite@2.5.1
    - @antv/g-camera-api@2.0.45
    - @antv/g-dom-mutation-observer-api@2.0.42
    - @antv/g-web-animations-api@2.1.32

## 6.2.0

### Minor Changes

- 697a47f: fix: multiple canvas rendering errors

### Patch Changes

- Updated dependencies [ca228f9]
- Updated dependencies [697a47f]
    - @antv/g-lite@2.5.0
    - @antv/g-camera-api@2.0.44
    - @antv/g-dom-mutation-observer-api@2.0.41
    - @antv/g-web-animations-api@2.1.31

## 6.1.30

### Patch Changes

- Updated dependencies [3cc63ef]
    - @antv/g-lite@2.4.1
    - @antv/g-camera-api@2.0.43
    - @antv/g-dom-mutation-observer-api@2.0.40
    - @antv/g-web-animations-api@2.1.30

## 6.1.29

### Patch Changes

- Updated dependencies [7fbf52f]
- Updated dependencies [f08291e]
- Updated dependencies [6a7c5bc]
- Updated dependencies [c14ba7b]
    - @antv/g-lite@2.4.0
    - @antv/g-camera-api@2.0.42
    - @antv/g-dom-mutation-observer-api@2.0.39
    - @antv/g-web-animations-api@2.1.29

## 6.1.28

### Patch Changes

- Updated dependencies [22e4e7b]
- Updated dependencies [ffe2611]
- Updated dependencies [4fb9eaa]
    - @antv/g-lite@2.3.2
    - @antv/g-camera-api@2.0.41
    - @antv/g-dom-mutation-observer-api@2.0.38
    - @antv/g-web-animations-api@2.1.28

## 6.1.27

### Patch Changes

- Updated dependencies [088eb0d]
- Updated dependencies [8aa491e]
    - @antv/g-lite@2.3.1
    - @antv/g-camera-api@2.0.40
    - @antv/g-dom-mutation-observer-api@2.0.37
    - @antv/g-web-animations-api@2.1.27

## 6.1.26

### Patch Changes

- Updated dependencies [43c533f]
- Updated dependencies [dfff8ae]
    - @antv/g-lite@2.3.0
    - @antv/g-camera-api@2.0.39
    - @antv/g-dom-mutation-observer-api@2.0.36
    - @antv/g-web-animations-api@2.1.26

## 6.1.25

### Patch Changes

- Updated dependencies [d4686e6]
    - @antv/g-web-animations-api@2.1.25

## 6.1.24

### Patch Changes

- Updated dependencies [f37001d]
    - @antv/g-lite@2.2.19
    - @antv/g-camera-api@2.0.38
    - @antv/g-dom-mutation-observer-api@2.0.35
    - @antv/g-web-animations-api@2.1.24

## 6.1.23

### Patch Changes

- Updated dependencies [8ced394]
    - @antv/g-lite@2.2.18
    - @antv/g-camera-api@2.0.37
    - @antv/g-dom-mutation-observer-api@2.0.34
    - @antv/g-web-animations-api@2.1.23

## 6.1.22

### Patch Changes

- Updated dependencies [802cf7d]
    - @antv/g-lite@2.2.17
    - @antv/g-camera-api@2.0.36
    - @antv/g-dom-mutation-observer-api@2.0.33
    - @antv/g-web-animations-api@2.1.22

## 6.1.21

### Patch Changes

- Updated dependencies [284b6cb]
    - @antv/g-lite@2.2.16
    - @antv/g-camera-api@2.0.35
    - @antv/g-dom-mutation-observer-api@2.0.32
    - @antv/g-web-animations-api@2.1.21

## 6.1.20

### Patch Changes

- Updated dependencies [6417631]
    - @antv/g-lite@2.2.15
    - @antv/g-camera-api@2.0.34
    - @antv/g-dom-mutation-observer-api@2.0.31
    - @antv/g-web-animations-api@2.1.20

## 6.1.19

### Patch Changes

- Updated dependencies [9d6fd39]
    - @antv/g-lite@2.2.14
    - @antv/g-camera-api@2.0.33
    - @antv/g-dom-mutation-observer-api@2.0.30
    - @antv/g-web-animations-api@2.1.19

## 6.1.18

### Patch Changes

- Updated dependencies [1424824]
    - @antv/g-lite@2.2.13
    - @antv/g-camera-api@2.0.32
    - @antv/g-dom-mutation-observer-api@2.0.29
    - @antv/g-web-animations-api@2.1.18

## 6.1.17

### Patch Changes

- Updated dependencies [d5e7a9f]
    - @antv/g-lite@2.2.12
    - @antv/g-camera-api@2.0.31
    - @antv/g-dom-mutation-observer-api@2.0.28
    - @antv/g-web-animations-api@2.1.17

## 6.1.16

### Patch Changes

- Updated dependencies [1d13497]
    - @antv/g-lite@2.2.11
    - @antv/g-camera-api@2.0.30
    - @antv/g-dom-mutation-observer-api@2.0.27
    - @antv/g-web-animations-api@2.1.16

## 6.1.15

### Patch Changes

- Updated dependencies [244d6dd]
- Updated dependencies [9ebc16b]
- Updated dependencies [2d71558]
- Updated dependencies [fad9325]
    - @antv/g-lite@2.2.10
    - @antv/g-camera-api@2.0.29
    - @antv/g-dom-mutation-observer-api@2.0.26
    - @antv/g-web-animations-api@2.1.15

## 6.1.14

### Patch Changes

- Updated dependencies [840bf90]
    - @antv/g-lite@2.2.9
    - @antv/g-camera-api@2.0.28
    - @antv/g-dom-mutation-observer-api@2.0.25
    - @antv/g-web-animations-api@2.1.14

## 6.1.13

### Patch Changes

- Updated dependencies [1fb7ecc]
    - @antv/g-lite@2.2.8
    - @antv/g-camera-api@2.0.27
    - @antv/g-dom-mutation-observer-api@2.0.24
    - @antv/g-web-animations-api@2.1.13

## 6.1.12

### Patch Changes

- Updated dependencies [f486a46]
    - @antv/g-lite@2.2.7
    - @antv/g-camera-api@2.0.26
    - @antv/g-dom-mutation-observer-api@2.0.23
    - @antv/g-web-animations-api@2.1.12

## 6.1.11

### Patch Changes

- Updated dependencies [4fa49f3]
    - @antv/g-lite@2.2.6
    - @antv/g-camera-api@2.0.25
    - @antv/g-dom-mutation-observer-api@2.0.22
    - @antv/g-web-animations-api@2.1.11

## 6.1.10

### Patch Changes

- Updated dependencies [a2b137e]
    - @antv/g-lite@2.2.5
    - @antv/g-camera-api@2.0.24
    - @antv/g-dom-mutation-observer-api@2.0.21
    - @antv/g-web-animations-api@2.1.10

## 6.1.9

### Patch Changes

- Updated dependencies [252427f5]
    - @antv/g-lite@2.2.4
    - @antv/g-camera-api@2.0.23
    - @antv/g-dom-mutation-observer-api@2.0.20
    - @antv/g-web-animations-api@2.1.9

## 6.1.8

### Patch Changes

- Updated dependencies [ad11268d]
    - @antv/g-lite@2.2.3
    - @antv/g-camera-api@2.0.22
    - @antv/g-dom-mutation-observer-api@2.0.19
    - @antv/g-web-animations-api@2.1.8

## 6.1.7

### Patch Changes

- Updated dependencies [0b639b81]
    - @antv/g-lite@2.2.2
    - @antv/g-camera-api@2.0.21
    - @antv/g-dom-mutation-observer-api@2.0.18
    - @antv/g-web-animations-api@2.1.7

## 6.1.6

### Patch Changes

- Updated dependencies [939663c2]
    - @antv/g-lite@2.2.1
    - @antv/g-camera-api@2.0.20
    - @antv/g-dom-mutation-observer-api@2.0.17
    - @antv/g-web-animations-api@2.1.6

## 6.1.5

### Patch Changes

- Updated dependencies [a3e07c16]
    - @antv/g-lite@2.2.0
    - @antv/g-camera-api@2.0.19
    - @antv/g-dom-mutation-observer-api@2.0.16
    - @antv/g-web-animations-api@2.1.5

## 6.1.4

### Patch Changes

- Updated dependencies [4aa12e8c]
    - @antv/g-lite@2.1.4
    - @antv/g-camera-api@2.0.18
    - @antv/g-dom-mutation-observer-api@2.0.15
    - @antv/g-web-animations-api@2.1.4

## 6.1.3

### Patch Changes

- Updated dependencies [e10b8679]
    - @antv/g-lite@2.1.3
    - @antv/g-camera-api@2.0.17
    - @antv/g-dom-mutation-observer-api@2.0.14
    - @antv/g-web-animations-api@2.1.3

## 6.1.2

### Patch Changes

- Updated dependencies [fc61bc17]
    - @antv/g-lite@2.1.2
    - @antv/g-camera-api@2.0.16
    - @antv/g-dom-mutation-observer-api@2.0.13
    - @antv/g-web-animations-api@2.1.2

## 6.1.1

### Patch Changes

- Updated dependencies [aed1e752]
- Updated dependencies [133b88be]
    - @antv/g-lite@2.1.1
    - @antv/g-camera-api@2.0.15
    - @antv/g-dom-mutation-observer-api@2.0.12
    - @antv/g-web-animations-api@2.1.1

## 6.1.0

### Minor Changes

- b09ec805: optimize performance

### Patch Changes

- Updated dependencies [b09ec805]
    - @antv/g-web-animations-api@2.1.0
    - @antv/g-lite@2.1.0
    - @antv/g-camera-api@2.0.14
    - @antv/g-dom-mutation-observer-api@2.0.11

## 6.0.14

### Patch Changes

- Updated dependencies [05adafa1]
    - @antv/g-lite@2.0.11
    - @antv/g-camera-api@2.0.13
    - @antv/g-dom-mutation-observer-api@2.0.10
    - @antv/g-web-animations-api@2.0.11

## 6.0.13

### Patch Changes

- Updated dependencies [fcd04674]
    - @antv/g-lite@2.0.9
    - @antv/g-camera-api@2.0.12
    - @antv/g-dom-mutation-observer-api@2.0.9
    - @antv/g-web-animations-api@2.0.10

## 6.0.12

### Patch Changes

- Updated dependencies [8832fb08]
    - @antv/g-lite@2.0.8
    - @antv/g-camera-api@2.0.11
    - @antv/g-dom-mutation-observer-api@2.0.8
    - @antv/g-web-animations-api@2.0.9

## 6.0.11

### Patch Changes

- Updated dependencies [5890d1ce]
    - @antv/g-lite@2.0.7
    - @antv/g-camera-api@2.0.10
    - @antv/g-dom-mutation-observer-api@2.0.7
    - @antv/g-web-animations-api@2.0.8

## 6.0.10

### Patch Changes

- Updated dependencies [a950bbc7]
    - @antv/g-lite@2.0.6
    - @antv/g-camera-api@2.0.9
    - @antv/g-dom-mutation-observer-api@2.0.6
    - @antv/g-web-animations-api@2.0.7

## 6.0.9

### Patch Changes

- Updated dependencies [a098d3ef]
    - @antv/g-camera-api@2.0.8

## 6.0.8

### Patch Changes

- Updated dependencies
    - @antv/g-camera-api@2.0.7

## 6.0.7

### Patch Changes

- Updated dependencies [8831a372]
    - @antv/g-camera-api@2.0.6

## 6.0.6

### Patch Changes

- Updated dependencies [335558a7]
    - @antv/g-lite@2.0.5
    - @antv/g-camera-api@2.0.5
    - @antv/g-dom-mutation-observer-api@2.0.5
    - @antv/g-web-animations-api@2.0.6

## 6.0.5

### Patch Changes

- Updated dependencies [5dfc52e3]
    - @antv/g-lite@2.0.4
    - @antv/g-camera-api@2.0.4
    - @antv/g-dom-mutation-observer-api@2.0.4
    - @antv/g-web-animations-api@2.0.5

## 6.0.4

### Patch Changes

- Updated dependencies [36521463]
    - @antv/g-lite@2.0.3
    - @antv/g-camera-api@2.0.3
    - @antv/g-dom-mutation-observer-api@2.0.3
    - @antv/g-web-animations-api@2.0.4

## 6.0.3

### Patch Changes

- Updated dependencies [2948b0f8]
    - @antv/g-lite@2.0.2
    - @antv/g-camera-api@2.0.2
    - @antv/g-dom-mutation-observer-api@2.0.2
    - @antv/g-web-animations-api@2.0.3

## 6.0.2

### Patch Changes

- Updated dependencies [6009d6f2]
    - @antv/g-web-animations-api@2.0.2

## 6.0.1

### Patch Changes

- Updated dependencies [acabbcb0]
    - @antv/g-lite@2.0.1
    - @antv/g-camera-api@2.0.1
    - @antv/g-dom-mutation-observer-api@2.0.1
    - @antv/g-web-animations-api@2.0.1

## 6.0.0

### Major Changes

- 424711bd: Use G6.0.

### Patch Changes

- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Insert event will trigger by default.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Transform origin should be relative to geometry bounds when using percentage unit.
- 424711bd: Lazy calculate geometry.
- 424711bd: Remove anchor attribute and modify geometry bounds calculation.
- 424711bd: Test.
- 424711bd: x/y in rect can be omitted.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Group geometry updater.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Test.
- 424711bd: Refactor transform.
- 424711bd: Test.
- 424711bd: Lazy calculate geometry.
- 424711bd: Transform can only be affected with the attribute.
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
- Updated dependencies [424711bd]
    - @antv/g-dom-mutation-observer-api@2.0.0
    - @antv/g-web-animations-api@2.0.0
    - @antv/g-camera-api@2.0.0
    - @antv/g-lite@2.0.0

## 5.18.25-next.20

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.20
    - @antv/g-web-animations-api@1.2.23-next.20
    - @antv/g-camera-api@1.2.23-next.20
    - @antv/g-lite@1.3.0-next.20

## 5.18.25-next.19

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.19
    - @antv/g-web-animations-api@1.2.23-next.19
    - @antv/g-camera-api@1.2.23-next.19
    - @antv/g-lite@1.3.0-next.19

## 5.18.25-next.18

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.18
    - @antv/g-web-animations-api@1.2.23-next.18
    - @antv/g-camera-api@1.2.23-next.18
    - @antv/g-lite@1.3.0-next.18

## 5.18.25-next.17

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.17
    - @antv/g-web-animations-api@1.2.23-next.17
    - @antv/g-camera-api@1.2.23-next.17
    - @antv/g-lite@1.3.0-next.17

## 5.18.25-next.16

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.16
    - @antv/g-web-animations-api@1.2.23-next.16
    - @antv/g-camera-api@1.2.23-next.16
    - @antv/g-lite@1.3.0-next.16

## 5.18.25-next.15

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.15
    - @antv/g-web-animations-api@1.2.23-next.15
    - @antv/g-camera-api@1.2.23-next.15
    - @antv/g-lite@1.3.0-next.15

## 5.18.25-next.14

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.14
    - @antv/g-web-animations-api@1.2.23-next.14
    - @antv/g-camera-api@1.2.23-next.14
    - @antv/g-lite@1.3.0-next.14

## 5.18.25-next.13

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.13
    - @antv/g-web-animations-api@1.2.23-next.13
    - @antv/g-camera-api@1.2.23-next.13
    - @antv/g-lite@1.3.0-next.13

## 5.18.25-next.12

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.12
    - @antv/g-web-animations-api@1.2.23-next.12
    - @antv/g-camera-api@1.2.23-next.12
    - @antv/g-lite@1.3.0-next.12

## 5.18.25-next.11

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.11
    - @antv/g-web-animations-api@1.2.23-next.11
    - @antv/g-camera-api@1.2.23-next.11
    - @antv/g-lite@1.3.0-next.11

## 5.18.25-next.10

### Patch Changes

- Transform origin should be relative to geometry bounds when using percentage unit.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.10
    - @antv/g-web-animations-api@1.2.23-next.10
    - @antv/g-camera-api@1.2.23-next.10
    - @antv/g-lite@1.3.0-next.10

## 5.18.25-next.9

### Patch Changes

- Group geometry updater.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.9
    - @antv/g-web-animations-api@1.2.23-next.9
    - @antv/g-camera-api@1.2.23-next.9
    - @antv/g-lite@1.3.0-next.9

## 5.18.25-next.8

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.8
    - @antv/g-web-animations-api@1.2.23-next.8
    - @antv/g-camera-api@1.2.23-next.8
    - @antv/g-lite@1.3.0-next.8

## 5.18.25-next.7

### Patch Changes

- Refactor transform.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.7
    - @antv/g-web-animations-api@1.2.23-next.7
    - @antv/g-camera-api@1.2.23-next.7
    - @antv/g-lite@1.3.0-next.7

## 5.18.25-next.6

### Patch Changes

- Lazy calculate geometry.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.6
    - @antv/g-web-animations-api@1.2.23-next.6
    - @antv/g-camera-api@1.2.23-next.6
    - @antv/g-lite@1.3.0-next.6

## 5.18.25-next.5

### Patch Changes

- 142a21f55: Insert event will trigger by default.
- Lazy calculate geometry.
- Updated dependencies [142a21f55]
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.5
    - @antv/g-web-animations-api@1.2.23-next.5
    - @antv/g-camera-api@1.2.23-next.5
    - @antv/g-lite@1.3.0-next.5

## 5.18.25-next.4

### Patch Changes

- Test.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.4
    - @antv/g-web-animations-api@1.2.23-next.4
    - @antv/g-camera-api@1.2.23-next.4
    - @antv/g-lite@1.3.0-next.4

## 5.18.25-next.3

### Patch Changes

- e4c1645ae: Test.
- Updated dependencies [e4c1645ae]
    - @antv/g-dom-mutation-observer-api@1.2.22-next.3
    - @antv/g-web-animations-api@1.2.23-next.3
    - @antv/g-camera-api@1.2.23-next.3
    - @antv/g-lite@1.3.0-next.3

## 5.18.25-next.2

### Patch Changes

- 8efc380a5: x/y in rect can be omitted.
- 614e15671: Transform can only be affected with the attribute.
- Updated dependencies [8efc380a5]
- Updated dependencies [614e15671]
    - @antv/g-dom-mutation-observer-api@1.2.22-next.2
    - @antv/g-web-animations-api@1.2.23-next.2
    - @antv/g-camera-api@1.2.23-next.2
    - @antv/g-lite@1.3.0-next.2

## 5.18.25-next.1

### Patch Changes

- Remove anchor attribute and modify geometry bounds calculation.
- Updated dependencies
    - @antv/g-dom-mutation-observer-api@1.2.22-next.1
    - @antv/g-web-animations-api@1.2.23-next.1
    - @antv/g-camera-api@1.2.23-next.1
    - @antv/g-lite@1.3.0-next.1

## 5.18.25-next.0

### Patch Changes

- Updated dependencies
    - @antv/g-lite@1.3.0-next.0
    - @antv/g-camera-api@1.2.23-next.0
    - @antv/g-dom-mutation-observer-api@1.2.22-next.0
    - @antv/g-web-animations-api@1.2.23-next.0

## 5.18.27

### Patch Changes

- Updated dependencies [10397c19]
    - @antv/g-lite@1.2.24
    - @antv/g-camera-api@1.2.25
    - @antv/g-dom-mutation-observer-api@1.2.24
    - @antv/g-web-animations-api@1.2.25

## 5.18.26

### Patch Changes

- Updated dependencies [1d25bf84]
    - @antv/g-lite@1.2.23
    - @antv/g-camera-api@1.2.24
    - @antv/g-dom-mutation-observer-api@1.2.23
    - @antv/g-web-animations-api@1.2.24

## 5.18.25

### Patch Changes

- Updated dependencies [11d23f39]
    - @antv/g-lite@1.2.22
    - @antv/g-camera-api@1.2.23
    - @antv/g-dom-mutation-observer-api@1.2.22
    - @antv/g-web-animations-api@1.2.23

## 5.18.24

### Patch Changes

- Updated dependencies [5f5cf270]
    - @antv/g-web-animations-api@1.2.22
    - @antv/g-lite@1.2.21
    - @antv/g-camera-api@1.2.22
    - @antv/g-dom-mutation-observer-api@1.2.21

## 5.18.23

### Patch Changes

- Updated dependencies [ce11b242]
    - @antv/g-lite@1.2.20
    - @antv/g-camera-api@1.2.21
    - @antv/g-dom-mutation-observer-api@1.2.20
    - @antv/g-web-animations-api@1.2.21

## 5.18.22

### Patch Changes

- Updated dependencies [d0900821]
    - @antv/g-web-animations-api@1.2.20

## 5.18.21

### Patch Changes

- Updated dependencies [6492cdf1]
    - @antv/g-lite@1.2.19
    - @antv/g-camera-api@1.2.20
    - @antv/g-dom-mutation-observer-api@1.2.19
    - @antv/g-web-animations-api@1.2.19

## 5.18.20

### Patch Changes

- Updated dependencies [4fdee19f]
- Updated dependencies [4fdee19f]
    - @antv/g-lite@1.2.18
    - @antv/g-camera-api@1.2.19
    - @antv/g-dom-mutation-observer-api@1.2.18
    - @antv/g-web-animations-api@1.2.18

## 5.18.19

### Patch Changes

- Updated dependencies [51b42d06]
    - @antv/g-lite@1.2.17
    - @antv/g-camera-api@1.2.18
    - @antv/g-dom-mutation-observer-api@1.2.17
    - @antv/g-web-animations-api@1.2.17

## 5.18.18

### Patch Changes

- Updated dependencies [7e3dbd76]
    - @antv/g-lite@1.2.16
    - @antv/g-camera-api@1.2.17
    - @antv/g-dom-mutation-observer-api@1.2.16
    - @antv/g-web-animations-api@1.2.16

## 5.18.17

### Patch Changes

- Updated dependencies [d2ed3d6d]
    - @antv/g-camera-api@1.2.16

## 5.18.16

### Patch Changes

- Updated dependencies [f109d836]
    - @antv/g-lite@1.2.15
    - @antv/g-camera-api@1.2.15
    - @antv/g-dom-mutation-observer-api@1.2.15
    - @antv/g-web-animations-api@1.2.15

## 5.18.15

### Patch Changes

- Updated dependencies [5e0de3dd]
    - @antv/g-lite@1.2.14
    - @antv/g-camera-api@1.2.14
    - @antv/g-dom-mutation-observer-api@1.2.14
    - @antv/g-web-animations-api@1.2.14

## 5.18.14

### Patch Changes

- Updated dependencies [e5d69c70]
    - @antv/g-lite@1.2.13
    - @antv/g-camera-api@1.2.13
    - @antv/g-dom-mutation-observer-api@1.2.13
    - @antv/g-web-animations-api@1.2.13

## 5.18.13

### Patch Changes

- Updated dependencies [eb61cba4]
- Updated dependencies [eb61cba4]
    - @antv/g-lite@1.2.12
    - @antv/g-camera-api@1.2.12
    - @antv/g-dom-mutation-observer-api@1.2.12
    - @antv/g-web-animations-api@1.2.12

## 5.18.12

### Patch Changes

- Updated dependencies [d63ea0bf]
    - @antv/g-lite@1.2.11
    - @antv/g-camera-api@1.2.11
    - @antv/g-dom-mutation-observer-api@1.2.11
    - @antv/g-web-animations-api@1.2.11

## 5.18.11

### Patch Changes

- Updated dependencies [414d08d9]
    - @antv/g-lite@1.2.10
    - @antv/g-camera-api@1.2.10
    - @antv/g-dom-mutation-observer-api@1.2.10
    - @antv/g-web-animations-api@1.2.10

## 5.18.10

### Patch Changes

- Updated dependencies [3856560c]
    - @antv/g-lite@1.2.9
    - @antv/g-camera-api@1.2.9
    - @antv/g-dom-mutation-observer-api@1.2.9
    - @antv/g-web-animations-api@1.2.9

## 5.18.9

### Patch Changes

- Updated dependencies [3d4f5da7]
- Updated dependencies [3d4f5da7]
- Updated dependencies [3d4f5da7]
    - @antv/g-lite@1.2.8
    - @antv/g-camera-api@1.2.8
    - @antv/g-dom-mutation-observer-api@1.2.8
    - @antv/g-web-animations-api@1.2.8

## 5.18.8

### Patch Changes

- Updated dependencies [70aa0b32]
- Updated dependencies [789bd4c9]
    - @antv/g-web-animations-api@1.2.7
    - @antv/g-camera-api@1.2.7
    - @antv/g-lite@1.2.7
    - @antv/g-dom-mutation-observer-api@1.2.7

## 5.18.7

### Patch Changes

- Updated dependencies [1b0901ba]
- Updated dependencies [1b0901ba]
- Updated dependencies [1b0901ba]
- Updated dependencies [1b0901ba]
- Updated dependencies [1b0901ba]
    - @antv/g-lite@1.2.6
    - @antv/g-camera-api@1.2.6
    - @antv/g-dom-mutation-observer-api@1.2.6
    - @antv/g-web-animations-api@1.2.6

## 5.18.6

### Patch Changes

- Updated dependencies [ff2f4585]
- Updated dependencies [6fa21f84]
    - @antv/g-lite@1.2.5
    - @antv/g-camera-api@1.2.5
    - @antv/g-dom-mutation-observer-api@1.2.5
    - @antv/g-web-animations-api@1.2.5

## 5.18.5

### Patch Changes

- Updated dependencies [6757ccbd]
    - @antv/g-lite@1.2.4
    - @antv/g-camera-api@1.2.4
    - @antv/g-dom-mutation-observer-api@1.2.4
    - @antv/g-web-animations-api@1.2.4

## 5.18.4

### Patch Changes

- Updated dependencies [6cbaae4d]
    - @antv/g-lite@1.2.3
    - @antv/g-camera-api@1.2.3
    - @antv/g-dom-mutation-observer-api@1.2.3
    - @antv/g-web-animations-api@1.2.3

## 5.18.3

### Patch Changes

- Updated dependencies [0eb5142d]
- Updated dependencies [71990540]
    - @antv/g-lite@1.2.2
    - @antv/g-camera-api@1.2.2
    - @antv/g-dom-mutation-observer-api@1.2.2
    - @antv/g-web-animations-api@1.2.2

## 5.18.2

### Patch Changes

- Updated dependencies [b0dd4788]
    - @antv/g-camera-api@1.2.1
    - @antv/g-lite@1.2.1
    - @antv/g-dom-mutation-observer-api@1.2.1
    - @antv/g-web-animations-api@1.2.1

## 5.18.1

### Patch Changes

- 12a14555: Declare sideEffects as `true`

## 5.18.0

### Minor Changes

- Remove default export in @antv/g-math

### Patch Changes

- Updated dependencies
    - @antv/g-camera-api@1.2.0
    - @antv/g-dom-mutation-observer-api@1.2.0
    - @antv/g-lite@1.2.0
    - @antv/g-web-animations-api@1.2.0
