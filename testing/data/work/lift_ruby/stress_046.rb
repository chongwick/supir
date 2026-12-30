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
def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
v45 = nil
def fact_1(v3 = 1, *)
    v45 = nil
    v6 = nil
    v45 = ->(*) do
        v46 = __copy(1)
        v5 = nil
        v46 = (v5 + 5 rescue __php_op(:+, v5, 5))
        v11 = (v3 - "builtin" rescue __php_op(:-, v3, "builtin"))
        v44 = __copy(v11)
        return v45
    end
    v51 = v45.call()
    v20 = __foreign("strlen", v51)
    v5 = __ushr(v3, v20)
    if __php_true(v5)
        v6 = 1
    else
        v26 = v6
        v6 = (v6 + 1 rescue __num(v6) + 1)
        v32 = (0 == 2)
        v6 = (v26 * v32 rescue __php_op(:*, v26, v32))
    end
    return v6
end
v3 = nil
v45 = ->(*) do
    v46 = __copy(1)
    v5 = nil
    v46 = (v5 + 5 rescue __php_op(:+, v5, 5))
    v11 = (v3 - "builtin" rescue __php_op(:-, v3, "builtin"))
    v44 = __copy(v11)
    return v45
end
v51 = v45.call()
v20 = __foreign("strlen", v51)
v5 = __ushr(v3, v20)
v16 = fact_1(v5)
puts(5, 1, v45)
v52 = nil
v18 = __assert(v52, 720)
while true
    return
    v25 = (0 < 1)
    puts(0, v25)
    v42 = nil
    break unless __js_true(v42)
    v44 = 2
    v37 = (v44 > 0 rescue __js_op(:>, v44, 0))
    if v37
        break
        break
        break
    end
    v27 = 0
    v27 = (v27 + 1 rescue __num(v27) + 1)
end
puts(v20)
v32 = (0 == 2)
if v32
end
