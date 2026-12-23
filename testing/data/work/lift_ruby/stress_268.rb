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
    def f_23(*)
        v22 = 5
        v24 = ->(*) do
            return v22
        end
        v27 = v24.call()
        return v27
    end
    v6 = nil
    return v6
    v121 = [1, 2, 3, 1]
    v122 = nil
    v123 = nil
    v41 = (12 % 5 rescue __php_op(:%, 12, 5))
    puts(v41)
    v42 = nil
    v125 = v121
    v122, v123, *v42 = *v121
    v5 = (v125 <= 1 rescue __php_op(:<=, v125, 1))
    if v5
        v6 = 1
    else
        v61 = (12 >= 5)
        puts(v61)
        v62 = nil
        v12 = fact_1(v62)
        v6 = (v3 * v12 rescue __php_op(:*, v3, v12))
    end
end
v16 = fact_1(6)
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
