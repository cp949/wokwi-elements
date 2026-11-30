# Contributing to Wokwi Elements

First of all, thank you for considering contributing to Wokwi Elements!
Please go over these guidelines to ensure that your contribution lands
successfully.

## 작업 지침

- 테스트는 [docs/agents/testing.md](docs/agents/testing.md)를 따릅니다.
- 새로 쓰거나 고치는 주석과 문서는 [docs/agents/writing-styles.md](docs/agents/writing-styles.md)를 따릅니다.
- pull request의 기준 브랜치는 `dev`입니다. 보내기 전에 `pnpm verify`를 실행합니다.

## Creating a New Element

Before starting to work on a new element, please
[file an issue](https://github.com/cp949/wokwi-elements/issues/new)
to discuss the implementation.

Also, please make sure that any 3d-party graphics that you use
for the element is released under a permissive license (such as
MIT, BSD, Apache, or CC-BY), and that you give credits to the
original authors as required.

To create the element, use our generator (`packages/wokwi-elements/scripts/new-element.mjs`), by running:

```
pnpm run new-element demo
```

Replacing `demo` with your actual element name (e.g. `led`).

Running this command will also generate a Storybook file for
the new element. You can then start Storybook by runnning:

```
pnpm run storybook
```

This will open a local dev server at http://localhost:6006, where you
can interact with your new element and see any changes live, similar to
https://elements.wokwi.com.

## Changesets

If your change affects the published package, run `pnpm run changeset` and commit
the generated `.changeset/*.md` file with your change. Do not edit the `version`
field in `package.json` by hand.

## Element Guidelines

Please make sure to follow these guidelines when working on your new element:

1. If the element is an input element (knob, button, slider, etc.), it has
   to be keyboard accessible (i.e. adding the `tabindex` attribute, listening
   for the `keydown` and `keyup` events, etc).
2. Make sure that your element renders well and functions on mobile devices.
3. Add docstring to the element class and any public properties/methods. These
   doc strings will appear in the Docs tag in storybook. Check out the [Resistor
   Element](packages/wokwi-elements/src/resistor-element.ts) for an example.
4. Include a `pinInfo` property in your elements. This property defines the pins
   of the element, specifying at least the name and x/y position of each pin.

   Example (from the [LED element](packages/wokwi-elements/src/led-element.ts)):

   ```typescript
   readonly pinInfo: ElementPin[] = [
     { name: 'A', x: 24, y: 42, signals: [], description: 'Anode' },
     { name: 'C', x: 16, y: 42, signals: [], description: 'Cathode' },
   ];
   ```

5. Create a storybook story for each element configuration. For example, check the [LCD1602
   stories](apps/storybook/stories/lcd1602-element.stories.ts)
6. 배포 대상 TypeScript 파일의 상대 import와 export에는 실행 시 생성될 `.js` 확장자를 붙입니다.
7. Your commit messages should follow the [conventional commits
   standard](https://www.conventionalcommits.org/), e.g.:
   `feat: add neopixel element`

## Debugging Pin Info

When working on the `pinInfo` property, it is often useful to visually see the
pins that you define. To see the pin locations, add the `<wokwi-show-pins>`
utility element to your story:

1. Wrap your element with the <wokwi-show-pins> element, e.g.
   ```
   export const HCSR04 = () => html`
     <wokwi-show-pins>
       <wokwi-hc-sr04></wokwi-hc-sr04>
     </wokwi-show-pins>
   `;
   ```
2. When you are happy with the pin definition, please remove the `<wokwi-show-pins>`
   from your story. It is only a debugging tool, and shouldn't be present in the final story.

## Video Tutorial and Blog Post

The [Membrane keypad element live-coding video tutorial](https://www.youtube.com/watch?v=gh27icNatwA) walks
through the complete process behind creating an element: research, drawing, and writing the code /
stories.

If you prefer reading over watching a video, please check out [Recreating The Arduino Pushbutton Using SVG And &lt;lit-element&gt;](https://www.smashingmagazine.com/2020/01/recreating-arduino-pushbutton-svg/).
