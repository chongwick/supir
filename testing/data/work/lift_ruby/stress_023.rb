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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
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
    v6 = nil
    v137 = 12.to_s
    puts(v137)
    v138 = nil
    v33 = (v138.respond_to?(:call) ? v138.call(2) : nil)
    v5 = (v3 <= v33 rescue __php_op(:<=, v3, v33))
    if v5
        v6 = 1
        v46 = 4
        v59 = 12
        v127 = v59
        v59 = (v59 - 1 rescue __num(v59) - 1)
        puts(v46, v127)
        v58 = nil
        v11 = (v3 - v58 rescue __php_op(:-, v3, v58))
        v12 = fact_1(v11)
        v6 = (v3.to_s + v12.to_s)
        v48 = __php_try(:>, v46, ("A" * 65536))
        if v48
            v46 = 2
            v46 = 3
            v51 = "only here"
        end
    end
    return v6
    v135 = __to_f(12)
    v22 = 0
    v22 = (v22 + v135 rescue __js_op(:+, v22, v135))
    v28 = (v22 < 5 rescue __js_op(:<, v22, 5))
    if v28
        v30 = __invoke(nil, v28)
    end
end
v16 = fact_1(true)
v115 = (+12)
v18 = __assert(v16, v115)
v20 = __foreign("strlen", "builtin")
puts(v20)
