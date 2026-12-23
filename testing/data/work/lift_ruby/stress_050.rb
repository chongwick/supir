SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
def fact_1(v3 = 5, *)
    v79 = nil
    v6 = nil
    v33 = __invoke(1, 2)
    v5 = (v3 << v33 rescue __php_op(:<<, v3, v33))
    if __php_true(v5)
        v6 = 1
        for v44 in __values(2)
            if __js_true(1)
                return
                v25 = nil
                v30 = __invoke("key", v25)
            end
            return
            v48 = nil
            puts(v48)
        end
    else
        def gen_46(*)
            v48 = nil
            v50 = nil
            v53 = nil
        end
        def gen_34(*)
            v36 = nil
            v38 = nil
            v41 = nil
        end
        v54 = gen_46()
        for v56 in __values(v54)
            v79 = ->(v81 = nil, *) do
                v78 = 0
                v78 = (v78 + v81 rescue __js_op(:+, v78, v81))
                v23 = ->(v25 = nil, *) do
                    v22 = 0
                    v22 = (v22 + v25 rescue __js_op(:+, v22, v25))
                    return v22
                end
                if __js_true(v23)
                    v86 = (v79.respond_to?(:call) ? v79.call(v81) : nil)
                end
                return
                return v78
            end
            puts(v56)
        end
        v22 = 0
        v16 = fact_1(6)
        v6 = (v22 * v16 rescue __php_op(:*, v22, v16))
    end
    v78 = 0
    return v78
end
v16 = fact_1(6)
v18 = __assert(v16, 720)
v79 = nil
v20 = __foreign("strlen", v79)
puts(v20)
