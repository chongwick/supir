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
def fact_1(v3 = (2 - 1), *)
    v6 = nil
    v5 = __php_try(:<=, v3, (-Float::INFINITY))
    if v5
        v6 = 1
        while true
            v26 = (0 < 10)
            v49 = v26
            v26 = (v26 + 1 rescue __num(v26) + 1)
            v22 = 0
            v22 = (v22 + v49 rescue __js_op(:+, v22, v49))
            v6 = (v22 * 2 rescue __php_op(:*, v22, 2))
            v39 = (0 < 4)
            break unless v39
            if __js_true(2)
                next
            else
                v46 = (0 <=> 3)
                if v46
                    break
                end
                next
            end
        end
    end
    v11 = (2 - 1)
    return v11
end
v16 = fact_1(4)
v56 = proc do |v57|
    v6 = nil
    v59 = (v57 == v6)
    if v59
        next false
    end
    v52 = 0
    v52 = (v52 + v57)
end
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
