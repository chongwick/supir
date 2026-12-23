    bug = '[ruby-core:79632] [Bug #13236] cannot include refinement module'
    r = nil
    m = Module.new do
      r = refine(String) {def test;:ok end}
    end
    assert_raise_with_message(TypeError, /refinement/, bug) do
      m.module_eval {include r}
    end
    assert_raise_with_message(TypeError, /refinement/, bug) do
      m.module_eval {prepend r}
    end
