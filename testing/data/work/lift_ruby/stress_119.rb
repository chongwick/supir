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
def fact_1(v3 = 5, *)
    v23 = nil
    v6 = nil
    v23 = ->(*, &v25) do
        v61 = /^a.*z$/m
        puts(v61)
        v62 = nil
        v22 = 0
        v22 = (v22 + v62 rescue __php_op(:+, v22, v62))
        v39 = nil
        v33 = v23.call(v39)
        v5 = (v3.eql?(v33))
        if v5
            v6 = 1
            v34 = 0
            v34 = (v34 + 0)
            if v34
                return
                return 0
            end
        end
        if __js_true(v39)
            v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
            v38 = proc do |v39|
                v34 = (v34 + 0)
            end
        end
        v65 = ("a"..."f")
        return v65
    end
    return v6
end
v34 = 0
v16 = fact_1(v34)
v3 = nil
v11 = (v3 - 9223372036854775807 rescue __php_op(:-, v3, 9223372036854775807))
v12 = fact_1(v11)
v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
