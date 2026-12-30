def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __opaque(scope, text)
    eval(text, scope)
rescue SyntaxError
    nil
end
seq_scope ||= binding
v1 = __opaque(seq_scope, "Module.new do\n" \
    "      def first = 0x6f56.instance_exec { super }\n" \
    "\n" \
    "      def itself = proc { super }\n" \
    "    end")
begin
    v3 = :first
    v4 = v1.instance_method(v3)
    v5 = []
    v6 = v4.bind_call(v5)
rescue StandardError => v8
end
v9 = []
v12 = false.bind_call(v9)
v13 = Object.new()
v34 = []
v14 = v13.instance_exec(&v12)
v54 = RuntimeError.new("new error")
v15 = v14.equal?(v54)
v16 = __assert(v15)
v17 = v12.call()
v18 = v17.equal?(v9)
v19 = __assert(v18)
v66 = Object.new()
seq_scope ||= binding
seq_scope.local_variable_set(:message, v66)
v67 = __opaque(seq_scope, "def message.to_str; \"DETAILED MESSAGE\"; end")
v66 = seq_scope.local_variable_get(:message)
v21 = Class.new(v67)
v22 = v21.new()
v23 = v22.instance_exec(&v12)
v24 = v23.equal?(v22)
v25 = __assert(v24)
