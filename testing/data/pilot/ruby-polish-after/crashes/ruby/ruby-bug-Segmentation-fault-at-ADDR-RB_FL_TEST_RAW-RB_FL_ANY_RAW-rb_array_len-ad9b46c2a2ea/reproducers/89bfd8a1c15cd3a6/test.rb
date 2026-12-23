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
v10 = :itself
v11 = v1.instance_method(v10)
v12 = v11.bind_call(v9)
v13 = Object.new()
v14 = v13.instance_exec(&v12)
v15 = v14.equal?(v13)
v16 = __assert(v15)
v17 = v12.call()
v18 = v17.equal?(v9)
v19 = __assert(v18)
v20 = Array
v21 = Class.new(v20)
v22 = v21.new()
v23 = v22.instance_exec(&v12)
v24 = v23.equal?(v22)
v25 = __assert(v24)
