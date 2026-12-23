  def some_method = 0

  def test_body(key)
    some_method
    key = key.to_s # setting of local relevant

    key == "symbol"
  end

  def jit_caller = test_body("session_id")

  jit_caller # first iteration, non-escaped environment
  alias some_method binding # induce environment escape
  test_body(:symbol)
