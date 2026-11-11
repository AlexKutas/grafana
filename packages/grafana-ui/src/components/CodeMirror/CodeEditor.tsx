import CodeMirror from '@uiw/react-codemirror';
import { memo } from 'react';

import { type CodeMirrorEditorProps, type CodeMirrorEditorSetupProps } from './types';
import { isThemeOverrides, useCodeMirrorSetup } from './useCodeMirrorSetup';

type PublicSetupProps = Omit<CodeMirrorEditorProps, 'loadingFallback'>;

/** Requires every key to be listed, so a public prop can't be skipped when copying. */
type EveryProp<T> = { [K in keyof Required<T>]: T[K] };

/**
 * Copies only the public props, so a plugin's raw extensions never reach CodeMirror,
 * even through a type cast or plain JavaScript.
 */
function toSetupProps(props: CodeMirrorEditorProps): EveryProp<PublicSetupProps> {
  return {
    value: props.value,
    language: props.language,
    sqlDialect: props.sqlDialect,
    height: props.height,
    onChange: props.onChange,
    onBlur: props.onBlur,
    onSave: props.onSave,
    'aria-label': props['aria-label'],
    'aria-labelledby': props['aria-labelledby'],
    completionSources: props.completionSources,
    completionMode: props.completionMode,
    completeOnSpace: props.completeOnSpace,
    variableSuggestions: props.variableSuggestions,
    variableCompletionOptions: props.variableCompletionOptions,
    signatureHelp: props.signatureHelp,
    placeholder: props.placeholder,
    basicSetup: props.basicSetup,
    theme: isThemeOverrides(props.theme) ? props.theme : undefined,
    indentWithTab: props.indentWithTab,
    readOnly: props.readOnly,
    lineWrapping: props.lineWrapping,
  };
}

export const CustomCodeEditor = memo(function CustomCodeEditor(props: CodeMirrorEditorSetupProps) {
  const { ref, props: editorProps, languageAlert } = useCodeMirrorSetup(props);

  return (
    <>
      {languageAlert}
      <CodeMirror ref={ref} {...editorProps} />
    </>
  );
});

export const CodeEditor = memo(function CodeEditor(props: CodeMirrorEditorProps) {
  return <CustomCodeEditor {...toSetupProps(props)} />;
});
